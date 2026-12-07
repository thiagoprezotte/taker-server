import {
  Column,
  CreateDateColumn,
  DeleteDateColumn,
  Entity,
  JoinColumn,
  ManyToOne,
  PrimaryGeneratedColumn,
  Relation,
  UpdateDateColumn,
} from "typeorm";
import { Credential } from "../credentials.entity";

@Entity({ name: "connections", schema: "pluggy" })
export class Connection {
  @PrimaryGeneratedColumn("uuid")
  id: string;

  @CreateDateColumn({ name: "created_at" })
  createdAt: Date;

  @UpdateDateColumn({ name: "updated_at" })
  updatedAt: Date;

  @DeleteDateColumn({ name: "deleted_at", nullable: true })
  deletedAt: Date | null;

  @Column({ name: "credential_id", type: "uuid" })
  credentialId: string;

  @ManyToOne(() => Credential, (credential) => credential.connections)
  @JoinColumn({ name: "credential_id" })
  credential?: Relation<Credential>;

  @Column({ name: "external_id" })
  externalId: string;

  @Column()
  name: string;
}
