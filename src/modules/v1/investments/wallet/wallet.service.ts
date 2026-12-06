import { Injectable } from "@nestjs/common";
import { TopicsService } from "../topics/topics.service";
import { Calculator, Wallet } from "../topics/calculator/calculator.engine";

@Injectable()
export class WalletService {
  constructor(
    private readonly topicsService: TopicsService,
    private readonly calculator: Calculator
  ) {}

  async consolidate({
    userId,
    from,
    to,
  }: { userId: string; from?: string; to?: string }): Promise<Wallet> {
    const topics = await this.topicsService.searchAllDetailed({ userId });
    return this.calculator.consolidate({ topics, from, to });
  }
}
