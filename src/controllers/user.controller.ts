import { Request, Response, NextFunction } from "express";

import { BaseController } from "./baseController";
import UserService from "../helpers/user.service";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import { sequelize } from "../config/sequelize";
import { APIError } from "../utils/apiError.utils";
import { Users } from "../models/users";
import { Authenticate } from "../middleware/authentication";
import otpAuthenticattion from "../utils/otp-validation";
import { asyncHandler } from "../utils/async-handler";

class UserController extends BaseController {
  addUser = asyncHandler(async (req: Request) => {
    let body = req.body;

    // Generate random password
    const password = crypto
      .randomBytes(10)
      .toString("base64")
      .replace(/[^a-zA-Z]/g, "")
      .slice(0, 10);

    // Hash password before storing
    const hashPassword = await bcrypt.hash(password, 10);
    body.password = hashPassword;

    const addUser = await UserService.addUserService(body);

    if (!addUser.status) {
      throw new Error("Failed to add user");
    }

    // Return original password to admin (not hashed)
    addUser.data.password = password;
    return addUser.data;
  });

  listUsers = asyncHandler(async (req: Request) => {
    const limit = Number(req.query.limit ?? 10);
    const page = Number(req.query.page ?? 1);
    const searchQuery = (req.query.search ?? "").toString();

    const users = await UserService.listUsers(limit, page, searchQuery);
    return users.data;
  });

  login = asyncHandler(async (req: Request) => {
    let { email, password, remember_me } = req.body;
    email = email?.trim();

    const userExist: any = await UserService.getUserService({
      email,
      is_active: true,
    });

    if (!userExist) {
      throw new Error("User not found");
    }

    const match = await bcrypt.compare(password, userExist?.password);

    if (!match) {
      throw new Error("Incorrect password, please try again");
    }

    // Update last login timestamp
    await Users.update(
      { last_Login: new Date() },
      { where: { id: userExist.id } }
    );

    // Generate JWT token
    const token = Authenticate.generateToken(
      {
        id: userExist?.id,
        email: userExist?.email,
        role_id: userExist?.userRoles?.role_id,
        name: userExist?.name,
      },
      remember_me
    );

    // Generate OTP
    const otpExpiry = new Date(Date.now() + 2 * 60 * 1000);
    const otp = await otpAuthenticattion.generateAndStoreOTP(email, otpExpiry);

    // ROLE + PERMISSIONS MAPPING
    const role = userExist?.userRoles[0]?.role;
    const modules = role?.roleAttributes || [];
    const permissions = role?.permissions || [];

    const mappedPermissions: Record<string, string[]> = {};

    modules.forEach((module: any) => {
      const moduleName = module.attribute?.name;
      const moduleAttrId = module.attribute_id;

      if (!moduleName) return;

      mappedPermissions[moduleName] = permissions
        .filter((p: any) => p.attribute_id === moduleAttrId)
        .map((p: any) => p.name);
    });

    return {
      id: userExist?.id,
      token: "Bearer " + token,
      role_id: userExist?.userRoles?.role_id,
      role: role?.name,
      permissions: mappedPermissions,
      otp,
    };
  });


  verifyOtp = asyncHandler(async (req: Request) => {
    const values = req.body;
    const data = await UserService.validateOTP(values.email, values.otp);

    if (!data) {
      throw new Error("Entered OTP in incorrect, Please try again");
    }
    return data;
  });

  sendFrogotPwdOtp = asyncHandler(async (req: Request) => {
     let { email, password, remember_me } = req.body;
    email = email?.trim();
    const userExist: any = await UserService.getUserService({
      email,
      is_active: true,
    });

    if (!userExist) {
      throw new Error("User not found");
    }


    const otpExpiry = new Date(Date.now() + 2 * 60 * 1000);
    const otp = await otpAuthenticattion.generateAndStoreOTP(email, otpExpiry);

    return {otp:otp};
  });

   resetPassword = asyncHandler(async (req: Request) => {
    const values = req.body;
    const data = await UserService.resetPassword(values);

    if (!data) {
      throw new Error("Entered OTP in incorrect, Please try again");
    }
    return data.data;
  });

  profile = asyncHandler(async (req: any) => {

    console.log("req.user", req.user)
    
    const data = await UserService.profile(req.user.id);

    if (!data) {
      throw new Error("No data found");
    }
    return data;
  });

}
export default new UserController();
