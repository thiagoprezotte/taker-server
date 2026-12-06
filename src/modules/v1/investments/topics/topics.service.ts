import { Injectable, NotFoundException } from "@nestjs/common";
import { Topic, TopicType } from "./topics.entity";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Calculator, Summary } from "./calculator/calculator.engine";

type TopicListItem = Pick<Topic, "id" | "createdAt" | "updatedAt" | "deletedAt" | "userId" | "name" | "type" | "details"> & {
  currentValue: number | null
}

interface TopicList {
  topics: TopicListItem[]
  total: number
}

@Injectable()
export class TopicsService {
  constructor(
    @InjectRepository(Topic)
    private readonly repository: Repository<Topic>,
    private readonly calculator: Calculator
  ) { }

  async searchAll({
    userId,
    page,
    pageSize,
  }: { userId: string; page: number; pageSize: number }): Promise<TopicList> {
    const [topics, total] = await this.repository.findAndCount({
      where: { userId },
      relations: { snapshots: true },
      order: { createdAt: "DESC" },
      skip: (page - 1) * pageSize,
      take: pageSize,
    });

    return {
      topics: topics.map((topic) => {
        const { snapshots, ...rest } = topic;
        return { ...rest, currentValue: topic.latestValuation()?.value ?? null };
      }),
      total,
    };
  }

  searchAllDetailed({ userId }: { userId: string }): Promise<Topic[]> {
    return this.repository.find({
      where: { userId },
      relations: { snapshots: true, transactions: true },
      order: { createdAt: "DESC" },
    });
  }

  async find({ id, userId }: { id: string; userId: string }): Promise<Topic> {
    const topic = await this.repository.findOne({
      where: { id, userId },
      relations: { snapshots: true, transactions: true },
    });
    if (!topic) throw new NotFoundException("Topic not found");

    return topic;
  }

  async summarize({
    id,
    userId,
    from,
    to,
  }: { id: string; userId: string; from?: string; to?: string }): Promise<Summary> {
    const topic = await this.find({ id, userId });
    return this.calculator.summarize({ topic, from, to });
  }

  create({
    userId,
    name,
    type,
    details
  }: { userId: string; name: string; type: TopicType; details: Record<string, any> | null }): Promise<Topic> {
    return this.repository.save(this.repository.create({ userId, name, type, details }));
  }

  async update({
    id,
    userId,
    ...input
  }: { id: string; userId: string; name?: string; details?: Record<string, any> | null }): Promise<Topic> {
    const topic = await this.find({ id, userId });
    if (input.name !== undefined) topic.name = input.name;
    if (input.details !== undefined) topic.details = input.details;
    return this.repository.save(topic);
  }

  async delete({ id, userId }: { id: string; userId: string }): Promise<void> {
    await this.find({ id, userId });
    await this.repository.softDelete({ id, userId });
  }
}
