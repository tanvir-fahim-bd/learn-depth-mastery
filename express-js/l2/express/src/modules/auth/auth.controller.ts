import type { Application, Request, Response } from "express";
import { authService } from "./auth.service";
import jwt from "jsonwebtoken";
import { pool } from "../../db";
import configurations from "../../config/index";
import sendResponse from "../../utils/sendResponse";

const login = async (req: Request, res: Response) => {
  try {
    const result = await authService.loginIntoDB(req.body);

    const { refreshToken } = result;

    res.cookie("refreshToken", refreshToken, {
      secure: false,
      httpOnly: true,
      sameSite: "lax",
      // maxAge: 7 * 24 * 60 * 60 * 1000 // 7 days
      path: "/",
      domain: "localhost",
    });

    // res.status(200).json({
    //     success: true,
    //     message: "User logged in successfully",
    //     data: result
    // })

    sendResponse(res, {
      statusCode: 200,
      success: true,
      message: "User logged in successfully",
      data: result,
    });
  } catch (error: any) {
    sendResponse(res, {
      statusCode: 500,
      success: false,
      message: error.message,
    });
  }
};

const generateToken = async (req: Request, res: Response) => {
  const refreshToken = req.cookies.refreshToken;
  const accessToken = await authService.generateTokenNew(refreshToken);

  sendResponse(res, {
    statusCode: 200,
    success: true,
    message: "Token generated successfully",
    data: { accessToken },
  });
};

export const loginController = { login, generateToken };
