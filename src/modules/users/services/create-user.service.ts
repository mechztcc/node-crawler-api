import { PrismaClient } from "../../../../generated/prisma";
import GlobalErrors from "../../../core/errors/global-errors";
import { CreateUserDTO } from "../dto/create-user.dto";

import { hash } from "bcryptjs";

export class CreateUserService {
  private _prisma: PrismaClient;

  constructor() {
    this._prisma = new PrismaClient();
  }
  async execute(payload: CreateUserDTO) {
    const emailExists = await this._prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (emailExists) {
      throw new GlobalErrors("Email já cadastrado");
    }

    const hashedPass = await hash(payload.password, 8);

    const user = await this._prisma.user.create({
      data: {
        name: payload.name,
        email: payload.email,
        password: hashedPass,
      },
    });

    return user;
  }
}
