import { BaseController } from "../controllers/baseController";
import { Users } from "../models/users";
import { APIError } from "../utils/apiError.utils";
import { CreateUserDTO, ResetPasswordDTO } from "../types/user";
import { Op } from "sequelize";
import pagination from "../utils/pagination";
import { UserRole } from "../models/user_roles";
import { Role } from "../models/role";
import { RoleAttribute } from "../models/role_attributes";
import { Attribute } from "../models/attribute";
import { Permission } from "../models/permissions";
import { UserOtp } from "../models/userOtp";
import { sequelize } from "../config/sequelize";
import bcrypt from "bcryptjs";
import { RolePermission } from "../models/role_permissions";

class UserService extends BaseController {
  async addUserService(body: CreateUserDTO) {
    try {
      let data = await Users.create(body);

      await UserRole.create({user_id:data.id, role_id:body.role_id})
      return { status: true, data: data };
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async listUsers(limit: number, page: number, searchQuery: string) {
    console.log("@UserService @listUsers");
    try {
      let searchCondition = {};

      // search query
      if (searchQuery) {
        searchCondition = {
          [Op.or]: [
            { name: { [Op.like]: `%${searchQuery}%` } },
            { email: { [Op.like]: `%${searchQuery}%` } },
          ],
        };
      }

      // handle payload
      let payload: any = {
        ...searchCondition,
        is_deleted: false,
      };

      let data: any = await Users.findAndCountAll({
        where: payload,
        limit: limit,
        include: [
          {
            model: UserRole,
            as: "userRoles",
            required: false,
            include: [
              {
                model: Role,
                as: "role",
                attributes: ["id", "name"],
                required: false
              },
            ],
          },
        ],
      });

      const result = pagination.paginationData(limit, page, data);

      return {
        status: true,
        data: result,
      };
    } catch (error) {
      console.error("BadgesService getBadgesList", error);
      throw new APIError(error.message, error.statusCode);
    }
  }

  async getUserService(body: any) {
    try {
      console.info("@UserService @getUserService");
      let data: any = await Users.findOne({
        where: body,
        // raw: true,
        include: [
          {
            model: UserRole,
            as: "userRoles",
            required: false,
            include: [
              {
                model: Role,
                as: "role",
                required: false,
                include: [
                  {
                    model: RoleAttribute,
                    as: "roleAttributes",
                    required: false,
                    include: [
                      {
                        model: Attribute,
                        as: "attribute",
                        required: false,
                        //         include: [
                        //           {
                        //             model: Permission,
                        //             as: "permissions",
                        //             required: false,
                        //           },
                        //         ],
                      },
                    ],
                  },
                  {
                    model: Permission,
                    as: "permissions",
                    required: false,
                  },
                ],
              },
            ],
          },
        ],
      });

      if (!data) {
        return null; // or throw new Error("User not found");
      }

      data = data.get({ plain: true });

      // console.log("data in login ===>>", data);
      return data;
    } catch (error) {
      console.log(error);
      throw new APIError(error.message, error.statusCode);
    }
  }

  async validateOTP(email: string, userOTP: string) {
    const result = await UserOtp.findOne({
      where: {
        email: email,
        otp: userOTP,
        is_used: false,
        is_active: true,
      },
      raw: true,
    });

    if (!result) {
      return false;
    }

    await sequelize.query("UPDATE user_otp SET is_used = 1 WHERE id = :id", {
      replacements: {
        id: result.id,
      },
    });

    return true;
  }

  async resetPassword(body: ResetPasswordDTO) {
    try {
      console.info("@userService @resetPasswordService");

      const hashPassword = await bcrypt.hash(body.password, 10);
      await Users.update(
        {
          password: hashPassword,
        },
        { where: { email: body.email } }
      );

      return { status: true, data: "Password reset successfully" };
    } catch (error) {
      console.error("UserService resetPasswordService", error);
      throw new APIError(error.message, error.statusCode);
    }
  }

  async profile(id: string) {
   let data: any = await Users.findOne({
        where: {id:id},
        // raw: true,
        attributes:["id", "name", "email", "phone", "department"],
        include: [
          {
            model: UserRole,
            as: "userRoles",
            required: false,
            include: [
              {
                model: Role,
                as: "role",
                required: false,
                attributes:["id", "name"],
              },
            ],
          },
        ],
      });

    if (!data) {
      return false;
    }

    return data;
  }
}

export default new UserService();
