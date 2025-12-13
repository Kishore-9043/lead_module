import { Op } from "sequelize";
import { sequelize } from "../config/sequelize";
import { BaseController } from "../controllers/baseController";
import { UserOtp } from "../models/userOtp";
// import { convertToSequalizeDateTime } from "./globalFunction";
import { APIError } from "./apiError.utils";
// import { StatusCodeEnum } from "./enums/status.enum";

class OtpAuthenticator extends BaseController {
  async generateAndStoreOTP(email: string, expiry: any) {
    const otp = Math.floor(100000 + Math.random() * 900000);
    const expiresAt = new Date(expiry); // OTP valid for 8 days
    // const formattedDate = convertToSequalizeDateTime(expiry); // 'YYYY-MM-DD HH:MM:SS'


    await UserOtp.update(
      { is_active: false },
      {
        where: {
          email: email,
          is_used: false,
        },
      }
    );

    let data = await UserOtp.create({
      email: email,
      otp: otp,
      expires_at: expiresAt,
    });

    return otp;
  }

  // Function to validate OTP
  // async validateOTP(email: string, userOTP: string, isRegister:any): Promise<boolean> {
  //   const result = await User_Otp.findOne({
  //     where: {
  //       Email: email,
  //       otp: userOTP,
  //       Is_Used: false,
  //       Is_Active: true,
  //     },
  //     raw: true,
  //   });

  //   if (!result)
  //     throw new APIError(
  //       "Wrong OTP Please Try again",
  //       StatusCodeEnum.HTTP_BAD_REQUEST
  //     );


  //   if (!isRegister) { 
  //     const created = new Date(result.CreatedDt).getTime();
  //     const now = Date.now();

  //     const diffMs = now - created;

  //     if (result && diffMs > 2 * 60 * 1000) {
  //       throw new APIError(
  //         "OTP Expires, Please Try again",
  //         StatusCodeEnum.HTTP_BAD_REQUEST
  //       );
  //     }
  //   }

    
  //   await sequelize.query("UPDATE user_otp SET Is_Used = 1 WHERE ID = :id", {
  //     replacements: {
  //       id: result.ID,
  //     },
  //   });
  //   return true;
  // }

  // async validateTOTP(email: any, userOTP: string): Promise<boolean> {
  //   const [result]: any = await sequelize.query(
  //     "SELECT * FROM user_otp WHERE email = :email AND otp = :otp AND is_used = 0",
  //     {
  //       replacements: {
  //         email: email,
  //         otp: userOTP,
  //       },
  //     }
  //   );

  //   if (result.length > 0) {
  //     await sequelize.query("UPDATE user_otp SET is_used = 1 WHERE id = :id", {
  //       replacements: {
  //         id: result[0].ID,
  //       },
  //     });
  //     return true;
  //   }
  //   return false;
  // }

  // async generateAndStoreOTPById(
  //   user_id: number,
  //   expiry: Date
  // ): Promise<string> {
  //   const otp = Math.floor(100000 + Math.random() * 900000).toString();
  //   const expiresAt = expiry; // OTP valid for 8 days

  //   await User_Otp.create({
  //     User_Id: user_id,
  //     otp: otp,
  //     Expires_at: convertToSequalizeDateTime(expiry),
  //   });

  //   return otp;
  // }

  // async validateOTPById(user_id: number, userOTP: string): Promise<boolean> {
  //   const [result]: any = await sequelize.query(
  //     "SELECT * FROM USER_OTP WHERE User_Id = :user_id AND otp = :otp AND Expires_at >= GETDATE() AND Is_Used = 0",
  //     {
  //       replacements: {
  //         user_id: user_id,
  //         otp: userOTP,
  //       },
  //     }
  //   );

  //   if (result.length > 0) {
  //     await sequelize.query("UPDATE USER_OTP SET Is_Used = 1 WHERE ID = :id", {
  //       replacements: {
  //         id: result[0].ID,
  //       },
  //     });
  //     return true;
  //   }
  //   return false;
  // }
}

export default new OtpAuthenticator();
