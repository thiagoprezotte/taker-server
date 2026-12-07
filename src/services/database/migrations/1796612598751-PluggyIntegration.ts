import { MigrationInterface, QueryRunner } from "typeorm";

export class PluggyIntegration1796612598751 implements MigrationInterface {
  name = "PluggyIntegration1796612598751";

  public async up(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`CREATE SCHEMA "pluggy"`);
    await queryRunner.query(`CREATE TABLE "pluggy"."connections" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "credential_id" uuid NOT NULL, "external_id" character varying NOT NULL, "name" character varying NOT NULL, CONSTRAINT "PK_0a1f844af3122354cbd487a8d03" PRIMARY KEY ("id"))`);
    await queryRunner.query(`CREATE TABLE "pluggy"."credentials" ("id" uuid NOT NULL DEFAULT uuid_generate_v4(), "created_at" TIMESTAMP NOT NULL DEFAULT now(), "updated_at" TIMESTAMP NOT NULL DEFAULT now(), "deleted_at" TIMESTAMP, "user_id" uuid NOT NULL, "client_id" character varying NOT NULL, "client_secret" character varying NOT NULL, CONSTRAINT "PK_1e38bc43be6697cdda548ad27a6" PRIMARY KEY ("id"))`);
    await queryRunner.query(`ALTER TABLE "investments"."topics" ADD "external_id" character varying`);
    await queryRunner.query(`ALTER TABLE "pluggy"."connections" ADD CONSTRAINT "FK_1e67bbbc9a90bdbfc5defe24e33" FOREIGN KEY ("credential_id") REFERENCES "pluggy"."credentials"("id") ON DELETE NO ACTION ON UPDATE NO ACTION`);
  }

  public async down(queryRunner: QueryRunner): Promise<void> {
    await queryRunner.query(`ALTER TABLE "pluggy"."connections" DROP CONSTRAINT "FK_1e67bbbc9a90bdbfc5defe24e33"`);
    await queryRunner.query(`ALTER TABLE "investments"."topics" DROP COLUMN "external_id"`);
    await queryRunner.query(`DROP TABLE "pluggy"."credentials"`);
    await queryRunner.query(`DROP TABLE "pluggy"."connections"`);
    await queryRunner.query(`DROP SCHEMA "pluggy"`);
  }
}
