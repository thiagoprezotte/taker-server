import { BadRequestException, Injectable } from "@nestjs/common";
import { Connection } from "./connections.entity";
import { CredentialsService } from "../credentials.service";
import { TopicsService } from "../../../investments/topics/topics.service";
import { PluggyClient, PluggyInvestment } from "../../../../../services/pluggy/client";

@Injectable()
export class ConnectionsService {
  constructor(
    private readonly credentialsService: CredentialsService,
    private readonly topicsService: TopicsService,
    private readonly pluggyClient: PluggyClient
  ) {}

  async create({
    userId,
    externalId,
    name,
  }: { userId: string; externalId: string; name: string }): Promise<Connection> {
    const credential = await this.credentialsService.find({ userId });
    return credential.createConnection({ externalId, name });
  }

  async searchInvestments({ id, userId }: { id: string; userId: string }): Promise<PluggyInvestment[]> {
    const credential = await this.credentialsService.find({ userId });
    const connection = credential.findConnection({ id });
    const apiKey = await this.credentialsService.authenticate({ userId });

    return this.pluggyClient.searchInvestments({ apiKey, itemId: connection.externalId });
  }

  async match({
    id,
    userId,
    matches,
  }: { id: string; userId: string; matches: { externalId: string; topicId: string }[] }): Promise<void> {
    const investments = await this.searchInvestments({ id, userId });

    const valuations = matches.map(({ externalId, topicId }) => {
      const investment = investments.find((investment) => investment.externalId === externalId);
      if (!investment) throw new BadRequestException("This investment does not belong to the connection");

      return { topicId, externalId, value: investment.balance, date: investment.date };
    });

    await this.topicsService.synchronize({
      userId,
      externalIds: investments.map((investment) => investment.externalId),
      valuations,
    });
  }
}
