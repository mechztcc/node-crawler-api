import { compare } from "bcryptjs";
import { PrismaClient } from "../../../../generated/prisma";
import GlobalErrors from "../../../core/errors/global-errors";
import { CreateSessionDTO } from "../dto/create-session.dto";

import { sign, verify } from "jsonwebtoken";

export class CreateSessionService {
  private _prisma: PrismaClient;

  constructor() {
    this._prisma = new PrismaClient();
  }

  async execute(payload: CreateSessionDTO) {
    const userExists = await this._prisma.user.findUnique({
      where: { email: payload.email },
    });

    if (!userExists) {
      throw new GlobalErrors("Credenciais inválidas");
    }

    const match = await compare(payload.password, userExists.password);
    if (!match) {
      throw new GlobalErrors("Credenciais inválidas");
    }

    const token = sign(
      {
        exp: Math.floor(Date.now() / 1000) + 60 * 60,
        id: `${userExists.id}`,
      },
      "secret"
    );

    return {
      email: userExists.email,
      name: userExists.name,
      token,
    };
  }
}
