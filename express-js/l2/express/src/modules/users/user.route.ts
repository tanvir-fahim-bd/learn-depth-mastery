import {Router} from "express";
import {userController} from "./user.controller";
import auth from "../../middleware/auth";
import {USER_ROLE}  from "../../type";

const router = Router();

// create user
router.post('/', userController.createUser);

// GET all users
router.get('/', auth(USER_ROLE.ADMIN, USER_ROLE.AGENT), userController.getAllUser);

// GET single user
router.get('/:id', userController.getSingleUser);

// update single user
router.put('/:id', userController.updateUser);

// delete single user
router.delete('/:id', userController.deleteUser);

export default router;