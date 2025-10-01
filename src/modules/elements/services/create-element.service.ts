import { PrismaClient } from "../../../../generated/prisma";
import GlobalErrors from "../../../core/errors/global-errors";
import { CreateElementDto } from "../dto/create-element.dto";

export class CreateElementService {
  private _prisma: PrismaClient;

  constructor() {
    this._prisma = new PrismaClient();
  }
  async store(payload: CreateElementDto) {
    const userExists = await this._prisma.user.findUnique({
      where: { id: payload.user_id },
    });

    if (!userExists) {
      throw new GlobalErrors("User not found");
    }

    const element = await this._prisma.elements.create({
      data: {
        name: payload.name,
        userId: payload.user_id,
      },
    });

    return element;
  }
}
