import express from "express";
import cookieParser from "cookie-parser";
import path from "path";
import { env } from "./config/env";
import apiRouter from "./routes";
import { notFound } from "./middleware/notFound.middleware";
import { errorHandler } from "./middleware/error.middleware";

export const app = express();

app.set("trust proxy", 1);

app.use(express.json());
app.use(cookieParser());

app.use("/api", apiRouter);
app.use("/api", notFound);

if (env.isProd) {
  const clientDist = path.resolve(__dirname, "./frontend");
  app.use(express.static(clientDist));
  app.use((req, res, next) => {
    if (req.method !== "GET") return next();
    res.sendFile(path.join(clientDist, "index.html"));
  });
}

app.use(errorHandler);
