import { BadRequestException, Injectable, NotFoundException } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { Credential } from "./credentials.entity";
import { ConnectToken, PluggyClient } from "../../../../services/pluggy/client";

@Injectable()
export class CredentialsService {
  constructor(
    @InjectRepository(Credential)
    private readonly repository: Repository<Credential>,
    private readonly pluggyClient: PluggyClient
  ) {}

  async find({ userId }: { userId: string }): Promise<Credential> {
    const credential = await this.repository.findOne({
      where: { userId },
      relations: { connections: true },
      order: { connections: { createdAt: "ASC" } },
    });
    if (!credential) throw new NotFoundException("Pluggy is not connected");

    return credential;
  }

  async authenticate({ userId }: { userId: string }): Promise<string> {
    const credential = await this.repository.findOne({
      where: { userId },
      select: { clientId: true, clientSecret: true },
    });
    if (!credential) throw new NotFoundException("Pluggy is not connected");

    return this.pluggyClient.authenticate(credential);
  }

  async create({
    userId,
    clientId,
    clientSecret,
  }: { userId: string; clientId: string; clientSecret: string }): Promise<Credential> {
    if (await this.repository.existsBy({ userId })) throw new BadRequestException("Pluggy is already connected");

    await this.pluggyClient.authenticate({ clientId, clientSecret });
    await this.repository.save(this.repository.create({ userId, clientId, clientSecret }));

    return this.find({ userId });
  }

  async createConnectToken({ userId }: { userId: string }): Promise<ConnectToken> {
    const apiKey = await this.authenticate({ userId });
    return this.pluggyClient.createConnectToken({ apiKey });
  }
}
