import type {NextFunction, Request, Response} from "express";
import jwt from "jsonwebtoken";
import type {JwtPayload} from "jsonwebtoken";
import configurations from '../config/index';
import { pool } from "../db";
import {Role} from "../type/index";


const auth = (...roles: Role[]) => {
  return async (req: Request, res: Response, next: NextFunction) => {
    try{
        const token = req.headers.authorization;
        if (!token) {
          return res.status(401).json({ message: "Unauthorized" });
        }

        const decoded = jwt.verify(token as string, configurations.JWT_SECRET) as JwtPayload;
        
        const user = await pool.query(
          `SELECT * FROM users WHERE id = $1`,
          [decoded.id]
        );

        if (!user.rows[0].is_active) {
          return res.status(403).json({ message: "Forbidden" });
        }

        if (roles.length && !roles.includes(user.rows[0].role)) {
          return res.status(403).json({ message: "Forbidden" });
        }

        req.user = decoded;

        next();
    }catch(error){
        res.status(401).json({
            success: false,
            message: "Unauthorized",
            error: error
        })
    }
  }
}

export default auth;