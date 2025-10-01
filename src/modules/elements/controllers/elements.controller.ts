import { Request, Response } from "express";
import { CreateElementDto } from "../dto/create-element.dto";
import { CreateElementService } from "../services/create-element.service";
import { FindElementsService } from "../services/find-elements.service";

export class ElementsController {
  private createElementService = new CreateElementService();
  private findElementsService = new FindElementsService();

  async store(req: Request, res: Response) {
    const payload: CreateElementDto = {
      name: req.body.name,
      user_id: Number(req.user?.id),
    };

    const element = await this.createElementService.store(payload);
    res.json(element);
  }

  async findElements(req: Request, res: Response) {
    const userId = Number(req.user?.id);
    const elements = await this.findElementsService.findAndSave(userId);
    res.json(elements);
  }
}
