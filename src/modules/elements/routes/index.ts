import { Request, Response, Router } from "express";
import { ElementsController } from "../controllers/elements.controller";
import { asyncHandler } from "../../../core/middlewares/async-handler.middleware";
import { celebrate, Joi, Segments } from "celebrate";
import { authenticateUser } from "../../../core/middlewares/authenticate-user.middleware";

const elementsRouter = Router();
const elementsController = new ElementsController();

elementsRouter.post(
  "/",
  celebrate({
    [Segments.BODY]: Joi.object().keys({
      name: Joi.string().min(3).required().messages({
        "string.empty": "O nome não pode estar vazio.",
        "string.min": "O nome deve ter pelo menos 3 caracteres.",
      }),
    }),
  }),
  authenticateUser,
  asyncHandler((req: Request, res: Response) =>
    elementsController.store(req, res)
  )
);

elementsRouter.get(
  "/find-elements",
  authenticateUser,
  asyncHandler((req: Request, res: Response) =>
    elementsController.findElements(req, res)
  )
);

export default elementsRouter;
