import { Router } from "express";
const userRoutes = Router();

import userController from "../../controllers/user.controller";
import { Authenticate } from "../../middleware/authentication";


userRoutes.post("/add", Authenticate.loginAccess, (req, res, next)=> userController.addUser(req, res, next));
userRoutes.get("/", (req, res, next)=> userController.listUsers(req, res, next));
userRoutes.post("/login", (req, res, next)=> userController.login(req, res, next));
userRoutes.post("/verifyOtp", (req, res, next)=> userController.verifyOtp(req, res, next));
userRoutes.post("/sendForgotPwdOTP", (req, res, next)=> userController.sendFrogotPwdOtp(req, res, next));
userRoutes.post("/resetPassword", (req, res, next)=> userController.resetPassword(req, res, next));
userRoutes.get("/profile", Authenticate.loginAccess, (req, res, next)=> userController.profile(req, res, next));


export default userRoutes;
