import hash = require("crypto");
import { pool } from "../../db";
const bcrypt = require('bcrypt');
import configurations from '../../config/index';
import jwt from "jsonwebtoken";
 

const loginIntoDB = async (payload: {email: string, password: string}) => {
  const { email, password } = payload;

  const user = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [email]
  );

  if (!user.rows[0]) {
    throw new Error("User not found");
  }

  const isMatch = await bcrypt.compare(password, user.rows[0].password);

  if (!isMatch) {
    throw new Error("Invalid credentials");
  }

 
  if(!user.rows[0].is_active) {
    throw new Error("User is not active");
  }

  delete user.rows[0].password;

  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role
  }

  const accessToken = jwt.sign(jwtPayload, configurations.JWT_SECRET, { expiresIn: '24h' });
  const refreshToken = jwt.sign(jwtPayload, configurations.JWT_REFRESH_SECRET, { expiresIn: '7d' });

  return { ...user.rows[0], accessToken, refreshToken };

};


const generateTokenNew = async (refreshToken: string) => {
  if(!refreshToken) {
    throw new Error("Refresh token is required");
  }

  const decoded = jwt.verify(refreshToken, configurations.JWT_REFRESH_SECRET as string);

  const user = await pool.query(
    `SELECT * FROM users WHERE email = $1`,
    [decoded.email]
  );

  if (!user.rows[0]) {
    throw new Error("User not found");
  }
 
  if(!user.rows[0].is_active) {
    throw new Error("User is not active");
  }

  delete user.rows[0].password;

  const jwtPayload = {
    id: user.rows[0].id,
    name: user.rows[0].name,
    email: user.rows[0].email,
    role: user.rows[0].role
  }

  const accessToken = jwt.sign(jwtPayload, configurations.JWT_SECRET, { expiresIn: '24h' });

  return accessToken;
}

export const authService = { loginIntoDB, generateTokenNew};
