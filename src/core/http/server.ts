import cors from "cors";
import express from "express";
import routes from "./routes";
import { errorMiddleware } from "../middlewares/error";
import { errors } from "celebrate";

const app = express();
app.use(express.json());
app.use(cors());

app.use(routes);
app.use(errors());

app.listen(3000, () => {
  console.log("Servidor rodando em http://localhost:3000");
});

app.use(errorMiddleware);
