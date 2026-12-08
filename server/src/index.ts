import cors from "cors";
import dotenv from "dotenv";
import express, { Express, Request, Response } from "express";

import router from "./routes";
import bodyParser = require("body-parser");
import path = require("path");
dotenv.config();

const app: Express = express();

app.use(cors());
const noCache = (req: Request, res: Response, next: express.NextFunction) => {
  res.header('Cache-Control', 'private, no-cache, no-store, must-revalidate');
  res.header('Expires', '-1');
  res.header('Pragma', 'no-cache');
  next();
}

app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: false }));

app.use(
  cors({
    origin: [
      "http://viscommerce.com",
      "https://viscommerce.com",
      "http://viscommerce.com",
      "http://gandivam.co.in",
      "https://gandivam.co.in",
      "http://127.0.0.1:5173",
      "http://localhost:5174",
      "http://localhost:5173",
      "http://viscommerce.in",
      "https://viscommerce.in",
      "http://viscommerceqa.co.in",
      "https://viscommerceqa.co.in",
    ],
    methods: ["GET", "POST"],
  })
);

app.use(`/`, router);

app.listen(process.env.PORT, () => {
  console.log("server started running at port : " + process.env.PORT);
});
