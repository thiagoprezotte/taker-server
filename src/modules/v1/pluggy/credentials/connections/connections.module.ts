import { Module } from "@nestjs/common";
import { CredentialsModule } from "../credentials.module";
import { TopicsModule } from "../../../investments/topics/topics.module";
import { ConnectionsController } from "./connections.controller";
import { ConnectionsService } from "./connections.service";

@Module({
  imports: [CredentialsModule, TopicsModule],
  controllers: [ConnectionsController],
  providers: [ConnectionsService],
})
export class ConnectionsModule {}
