import configurations from './config/index'; 
import userRouter from "./modules/users/user.route";
import profileRouter from "./modules/profiles/profile.route";
import authRouter from "./modules/auth/auth.route";
import express = require("express");
import logger  from "./middleware/logger";
import type {Application} from "express";
import globalErrorHandler  from "./middleware/globalErrorHandler";
import cors from "cors";
import cookieParser from "cookie-parser";

var corsOptions = {
  origin: ['http://localhost:5000'],
  optionsSuccessStatus: 200
} 

const app: Application = express();
app.use(cookieParser());
app.use(cors(corsOptions));
app.use(express.json());
app.use(express.text());
app.use(express.urlencoded({extended: true}));

app.use(logger);

app.use('/api/v1/users', userRouter);
app.use('/api/v1/profiles', profileRouter);
app.use('/api/v1/auth', authRouter);

app.use(globalErrorHandler);

export default app;