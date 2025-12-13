import { Express } from "express";
import healthCheck from "./v1/healthCheck.route";
import users from "./v1/users.routes";
import role from "./v1/role.route";
import attribute from "./v1/attribute.route";
import roleAttribute from "./v1/role-attribute.route";
import task from "./v1/task.route";
import inventory from "./v1/inventory.route";
import product from "./v1/product.route";
import leadsRoute from "./v1/leads.route";

const initializeRoutes = (app: Express) => {
  // Routes
  app.use("/api/", healthCheck);
  app.use("/api/user", users);
  app.use("/api/role", role);
  app.use("/api/attribute", attribute);
  app.use("/api/role-attribute", roleAttribute);
  app.use("/api/task", task);
  app.use("/api/product", product);
  app.use("/api/inventory", inventory);
  app.use("/api/leads", leadsRoute);
};



export default initializeRoutes;
