import { Request, Response } from "express";
import { CreateUserDTO } from "../dto/create-user.dto";
import { CreateUserService } from "../services/create-user.service";

export class UsersController {
  private createUserService = new CreateUserService();

  async store(req: Request, res: Response) {
    const payload: CreateUserDTO = req.body;

    const user = await this.createUserService.execute(payload);
    res.json(user);
  }
}
