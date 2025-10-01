import { Request, Response } from "express";
import { CreateSessionService } from "../services/CreateSession.service";
import { CreateSessionDTO } from "../dto/create-session.dto";

export class AuthController {
  private createSessionService = new CreateSessionService();
  async createSession(req: Request, res: Response) {
    const payload: CreateSessionDTO = req.body;

    const session = await this.createSessionService.execute(payload);
    res.json(session);
  }
}
