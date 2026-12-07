import { Module } from "@nestjs/common";
import { TypeOrmModule } from "@nestjs/typeorm";
import { Credential } from "./credentials.entity";
import { CredentialsController } from "./credentials.controller";
import { CredentialsService } from "./credentials.service";
import { PluggyClient } from "../../../../services/pluggy/client";

@Module({
  imports: [TypeOrmModule.forFeature([Credential])],
  controllers: [CredentialsController],
  providers: [CredentialsService, PluggyClient],
  exports: [CredentialsService, PluggyClient],
})
export class CredentialsModule {}
