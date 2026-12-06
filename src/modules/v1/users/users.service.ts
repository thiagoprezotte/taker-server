import { Injectable } from "@nestjs/common";
import { InjectRepository } from "@nestjs/typeorm";
import { Repository } from "typeorm";
import { User } from "./users.entity";

@Injectable()
export class UsersService {
  constructor(
    @InjectRepository(User)
    private readonly repository: Repository<User>
  ) {}

  searchByEmail({ email }: { email: string }): Promise<User | null> {
    return this.repository.findOneBy({ email });
  }

  create({ email, name }: { email: string; name: string }): Promise<User> {
    return this.repository.save(this.repository.create({ email, name }));
  }
}
