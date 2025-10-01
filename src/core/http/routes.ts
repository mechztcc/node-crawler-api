import { Router } from 'express';
import usersRouter from '../../modules/users/routes';
import authRouter from '../../modules/auth/routes';
import elementsRouter from '../../modules/elements/routes';


const routes = Router();
routes.use('/users', usersRouter);
routes.use('/auth', authRouter)
routes.use('/elements', elementsRouter)

export default routes;