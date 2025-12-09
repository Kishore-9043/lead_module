import { Express } from "express";
import healthCheck from "./v1/healthCheck.route";
import users from "./v1/users.routes";
import leadsRoute from "./v1/leads.route";
import leadTypesRoute from "./v1/leadTypes.route";

const initializeRoutes = (app: Express) => {
  console.log("ewqfqwE")
  // Routes
  app.use("/v1", healthCheck);
  app.use("/v1/user", users);
  app.use("/v1/leads", leadsRoute);
  app.use("/v1/leadTypes", leadTypesRoute);
};



export default initializeRoutes;
