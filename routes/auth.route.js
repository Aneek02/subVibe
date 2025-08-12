import { Router } from "express";
import { signUp, signIn, signOut } from "../controllers/auth.controller.js";

const authRouter = Router();//Creating a new router instance

//Path: /api/v1/auth/sign-up ,Route:(POST)
authRouter.post("/sign-up", signUp);
//Path: /api/v1/auth/sign-in ,Route:(POST)->{name,email,password}->CREATES A NEW USER
authRouter.post("/sign-in", signIn);
//Path: /api/v1/auth/sign-out ,Route:(POST)
authRouter.post("/sign-out", signOut);

export default authRouter;
