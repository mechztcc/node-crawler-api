import { Request, Response } from "express";
import { CreateElementDto } from "../dto/create-element.dto";
import { CreateElementService } from "../services/create-element.service";

export class ElementsController {
  private createElementService = new CreateElementService();

  async store(req: Request, res: Response) {
    const payload: CreateElementDto = {
      name: req.body.name,
      user_id: Number(req.user?.id),
    };

    const element = await this.createElementService.store(payload);
    res.json(element);
  }
}
