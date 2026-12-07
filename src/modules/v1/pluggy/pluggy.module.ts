import { Module } from "@nestjs/common";
import { CredentialsModule } from "./credentials/credentials.module";
import { ConnectionsModule } from "./credentials/connections/connections.module";

@Module({
  imports: [CredentialsModule, ConnectionsModule],
})
export class PluggyModule {}
