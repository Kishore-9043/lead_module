import jwt, { JwtPayload } from "jsonwebtoken";
import { Request, Response, NextFunction, RequestHandler } from "express";
import userService from "../helpers/user.service";
// import { UserRole } from "../utils/enums/role.enum";
import { APIError } from "../utils/apiError.utils";
// import userService from "../helpers/userService";
// import { LoginType } from "../constants/statuses&Types";
// import { redisService } from "../helpers/redisService";
const secretKey = process.env.JWT_SECRET;
const rememberMeExpiry: any = process.env.REMENBER_ME_TOKAN_EXPIRY || "7d";
const tokenExpiry: any = process.env.TOKAN_EXPIRY || "1d";
// import ldap from "ldapjs";
// import { StatusCodeEnum } from "../utils/enums/status.enum";
import { ResponseStatus } from "../responses/code";
import { LoginUserDTO } from "../types/user";

export interface CustomRequest extends Request {
  user: string | JwtPayload;
}

export class Authenticate {
  static generateToken = (data: LoginUserDTO,rememberMe: boolean = false) => {
    return jwt.sign(
      {
        time: Date(),
        ...data,
      },
      secretKey,
      {
        expiresIn: rememberMe ? rememberMeExpiry : tokenExpiry,
        //  expiresIn: rememberMe ? "7d" : "1d",
      }
    );
  };

  static tokenVerification = (token: any) => {
    try {
      let verifiedData = jwt.verify(token, secretKey);
      return verifiedData ? verifiedData : false;
    } catch (error) {
      console.error("tokenVerification", error);
      throw new APIError(error.message, error.statusCode);
    }
  };

  static loginAccess = async (req: any, res: Response, next: any) => {
    try {
      let token = req.headers["authorization"];
      if (!token) {
        return res.status(400).json({
          status: 400,
          message: "Please provide JWT token",
          data: [],
        });
      }
      token = token.split(" ")[1];
      let data: any = Authenticate.tokenVerification(token),
        user;

      user = await userService.getUserService({ id: data.id });
      if (!data.id || !user) {
        return res.status(403).json({
          status: 403,
          message: "Token invalid! Access denied",
          data: [],
        });
      }

      req.user = data;
      return next();
    } catch (e) {
      console.error("webAndAppLoginAccess", e);
      next(e);
      // return Response.errors(req, res, StatusCodes.HTTP_UNAUTHORIZED, MessageTypes.unAuthorizedAccess())
    }
  };

//   static getTokenFromHeaders(headers: any): string | null {
//     let token = headers["Authorization"] || headers["authorization"];
//     if (token?.startsWith("Bearer ")) {
//       return token.split(" ")[1];
//     }
//     return null;
//   }

//   static isValidateUser(allowedRoles: UserRole[]): any {
//     return async (req: Request, res: Response, next: NextFunction) => {
//       try {
//         const token = this.getTokenFromHeaders(req.headers);

//         if (!token) {
//           return res.status(401).json({
//             status: 401,
//             message: "Please provide JWT token",
//             data: [],
//           });
//         }

//         const data: any = this.tokenVerification(token);

//         const user = await userService.getUserService({ id: data.id });

//         if (!user) {
//           return res.status(401).json({
//             status: 401,
//             message: "Invalid JWT token",
//             data: [],
//           });
//         }

//         if (!allowedRoles.includes(user.Role_id)) {
//           return res.status(403).json({
//             status: 403,
//             message: "Access denied",
//             data: [],
//           });
//         }

//         // if (user.Role_id) {
//         //   return res.status(401).json({
//         //     status: 401,
//         //     message: "User is deleted",
//         //     data: [],
//         //   });
//         // }

//         (req as CustomRequest).user = data;
//         return next();
//       } catch (error) {
//         console.error("webAndAppLoginAccess", error);
//         if (
//           error.name === "TokenExpiredError" ||
//           error.message === "jwt expired"
//         ) {
//           return next(
//             new APIError("Token has expired", ResponseStatus.HTTP_UNAUTHORIZED)
//           );
//         }
//         next(error);
//       }
//     };
//   }

//   //   static async authenticateADUser(email: string, password: string): Promise<string> {
//   //   console.log("@authenticate, @authenticateADUser");

//   //   const client = ldap.createClient({
//   //     url: "ldaps://aeazdc001.eu.daikin.corpnet:636",
//   //     tlsOptions: {
//   //       rejectUnauthorized: false, // Change to true in production with valid certs
//   //     },
//   //   });

//   //   const serviceDN = "CN=LDAPReader,CN=Users,DC=eu,DC=daikin,DC=corpnet"; // 🔁 Replace with real service account DN
//   //   const servicePassword = "service_password"; // 🔁 Replace with actual password
//   //   const baseDN = "ou=Users,dc=eu,dc=daikin,dc=corpnet"; // Adjust if needed

//   //   return new Promise((resolve, reject) => {
//   //     client.on("error", (err) => {
//   //       console.error("LDAP client error:", err);
//   //       return reject(`LDAP client error: ${err.message}`);
//   //     });

//   //     // Step 1: Bind with service account
//   //     client.bind(serviceDN, servicePassword, (bindErr) => {
//   //       if (bindErr) {
//   //         console.error("Initial bind failed:", bindErr);
//   //         return reject("Service bind error");
//   //       }

//   //       console.log("Service bind successful");

//   //       const searchOptions: ldap.SearchOptions = {
//   //         filter: `(userPrincipalName=${email})`,
//   //         scope: "sub",
//   //         attributes: ["dn"],
//   //         timeLimit: 5,
//   //       };

//   //       // Step 2: Search for the user by userPrincipalName
//   //       client.search(baseDN, searchOptions, (err: any, res: any) => {
//   //         if (err) {
//   //           console.error("Search error:", err);
//   //           return reject(`Search error: ${err.message}`);
//   //         }

//   //         console.log("Search started...");
//   //         let userDN: string | null = null;

//   //         res.on("searchEntry", (entry: ldap.SearchEntry) => {
//   //           console.log("Search entry found:", entry.objectName);
//   //           userDN = entry.objectName;
//   //         });

//   //         res.on("error", (searchErr: Error) => {
//   //           console.error("Search stream error:", searchErr);
//   //           return reject(`Search error event: ${searchErr.message}`);
//   //         });

//   //         res.on("end", (result: any) => {
//   //           console.log("Search ended with status:", result?.status);

//   //           if (!userDN) {
//   //             console.log("User not found");
//   //             return reject("User not found");
//   //           }

//   //           console.log(`Trying to bind with user DN: ${userDN}`);

//   //           // Step 3: Attempt bind with user's email and password
//   //           client.bind(userDN, password, (userBindErr: any) => {
//   //             client.unbind();

//   //             if (userBindErr) {
//   //               console.error("User bind failed:", userBindErr);
//   //               return reject("Invalid credentials");
//   //             }

//   //             console.log("User authenticated successfully");
//   //             return resolve("User authenticated successfully");
//   //           });
//   //         });
//   //       });
//   //     });
//   //   });
//   // }

// static async authenticateADUser(
//     email: string,
//     password: string
//   ): Promise<any> {
//     console.log("@authenticate, @authenticateADUser");

//     const client = ldap.createClient({
//       url: "ldaps://aeazdc001.eu.daikin.corpnet:636",
//       tlsOptions: {
//         rejectUnauthorized: false,
//       },
//     });

//     return new Promise((resolve, reject) => {
//       client.on("error", (err) => {
//         return reject(`LDAP connection error: ${err.message}`);
//       });

//       // Try direct bind with UPN
//       const userPrincipalName = email; // assuming email is the UPN like john.doe@daikin.corpnet


//       client.bind(userPrincipalName, password, (err) => {
//         client.unbind(); // Clean up connection

//         if (err) {
//           // Instead of rejecting, resolve with a recognizable response so callers can handle gracefully
//           return resolve({ status: false, data: "Invalid credentials"}); 
//         }
//         return resolve("User authenticated successfully");
//       });
//     });
//   }
}
