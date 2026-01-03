import express from "express";
import cors from "cors";
import routes from "./route.js";
import errorMiddleware from "./middlewares/error.middleware.js";

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api", routes);
app.use(errorMiddleware);

export default app;
