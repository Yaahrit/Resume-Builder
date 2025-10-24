import express from "express";
import { loginUser, registerUser, getUserById, getUserResumes } from "../controllers/UserController.js";

import protect from "../middleware/authMiddlewares.js";
const userRouter = express.Router();

userRouter.post('/register',registerUser);
userRouter.post('/login',loginUser);
userRouter.get('/data',protect,getUserById);
userRouter.get('/resumes',protect,getUserResumes);

export default userRouter;