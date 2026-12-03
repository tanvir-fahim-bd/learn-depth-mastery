import { pool } from "../../db";
import {IUser}  from "./user.interface";
const bcrypt = require('bcrypt');

const createUserIntoDB = async (payload: IUser) => {
  const { name, email, password, age, role } = payload;

  const hash = await bcrypt.hash(password, 10);

  const result = await pool.query(
    `INSERT INTO users(name, email, password, age, role) 
            VALUES($1, $2, $3, $4, COALESCE($5, 'user')) RETURNING *`,
    [name, email, hash, age, role],
  );
  delete result.rows[0].password;
  return result;
};


const getAllUsersFromDB = async () => {
  const result = await pool.query('SELECT id, name, email, age, role, is_active FROM users');
  return result;
};

const getSingleUserFromDB = async (id: string) => {
  const result = await pool.query(`SELECT id, name, email, age, role, is_active FROM users where id = $1`, [id]);
  return result;
};

const updateUserFromDB = async (payload: IUser) => {
  const {id, name, password, age, is_active} = payload;    

  const result = pool.query(`
            UPDATE users 
            SET
            name = COALESCE($1, name),
            password = COALESCE($2, password),
            age = COALESCE($3, age),
            is_active = COALESCE($4, is_active)
            where id = $5 RETURNING *`,
            [name ?? null, password ?? null, age ?? null, is_active ?? null, id]
        );
  return result;
};

const deleteUserFromDB = async (id: string) => {
  const result = await pool.query(`
            DELETE FROM users 
            where id = $1 RETURNING *`,
            [id]
        );
  return result;
};



export const userService = { createUserIntoDB, getAllUsersFromDB, getSingleUserFromDB, updateUserFromDB, deleteUserFromDB};
