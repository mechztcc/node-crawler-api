import { Request, Response, Router } from "express";
import { AuthController } from "../controllers/auth.controller";
import { celebrate, Joi, Segments } from "celebrate";
import { asyncHandler } from "../../../core/middlewares/async-handler.middleware";

const authRouter = Router();
const authController = new AuthController();

authRouter.post(
  "/create-session",
  celebrate({
    [Segments.BODY]: Joi.object().keys({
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
  asyncHandler((req: Request, res: Response) =>
    authController.createSession(req, res)
  )
);

export default authRouter;
