import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  OneToMany,
  PrimaryGeneratedColumn,
  Repository,
  UpdateDateColumn,
} from "typeorm";
import { NotFoundException } from "@nestjs/common";
import { Connection } from "./connections/connections.entity";
import { TransactionContext } from "../../../../services/database/transaction.context";
import { encryptionTransformer } from "../../../../services/database/encryption.transformer";

@Entity({ name: "credentials", schema: "pluggy" })
export class Credential {
  private get connectionRepository(): Repository<Connection> {
    return TransactionContext.getManager().getRepository(Connection);
  }

  @PrimaryGeneratedColumn("uuid")
  id: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true })
  deletedAt: Date | null;

  @Column({ name: "user_id", type: "uuid" })
  userId: string;

  @Column({ name: "client_id" })
  clientId: string;

  @Column({ name: "client_secret", select: false, transformer: encryptionTransformer })
  clientSecret: string;

  @OneToMany(() => Connection, (connection) => connection.credential)
  connections: Connection[];

  findConnection({ id }: { id: string }): Connection {
    const connection = this.connections.find((connection) => connection.id === id);
    if (!connection) throw new NotFoundException("Connection not found");

    return connection;
  }

  createConnection({ externalId, name }: { externalId: string; name: string }): Promise<Connection> {
    return this.connectionRepository.save(
      this.connectionRepository.create({ credentialId: this.id, externalId, name })
    );
  }
}
