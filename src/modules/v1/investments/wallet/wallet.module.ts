import { Module } from "@nestjs/common";
import { TopicsModule } from "../topics/topics.module";
import { WalletController } from "./wallet.controller";
import { WalletService } from "./wallet.service";

@Module({
  imports: [TopicsModule],
  controllers: [WalletController],
  providers: [WalletService],
})
export class WalletModule {}
