import {Router} from "express";
import {loginController} from "./auth.controller";

const router = Router();

// login user
router.post('/login', loginController.login);
router.post('/refresh-token', loginController.generateToken);

export default router;