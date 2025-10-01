import { Router } from "express";
import { UsersController } from "../controllers/users.controller";
import { asyncHandler } from "../../../core/middlewares/async-handler.middleware";

const usersRouter = Router();
const usersController = new UsersController();

import { Request, Response } from "express";
import { celebrate, Joi, Segments } from "celebrate";

usersRouter.post(
  "/",
  celebrate({
    [Segments.BODY]: Joi.object().keys({
      name: Joi.string().min(3).required().messages({
        "string.empty": "O nome não pode estar vazio.",
        "string.min": "O nome deve ter pelo menos 3 caracteres.",
      }),
      email: Joi.string().email().required().messages({
        "string.email": "Email inválido.",
        "string.empty": "O email não pode estar vazio.",
      }),
      password: Joi.string().min(6).required().messages({
        "string.empty": "A senha não pode estar vazio.",
        "string.min": "A senha deve ter pelo menos 6 caracteres.",
      }),
    }),
  }),
  asyncHandler((req: Request, res: Response) => usersController.store(req, res))
);

export default usersRouter;
