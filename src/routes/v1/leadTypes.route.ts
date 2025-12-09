import { Router } from "express";
const leadTypesRoute = Router();

import leadTypes from "../../controllers/leadsType.controller";
// import { Authenticate } from "../../middleware/authentication"


leadTypesRoute.post("/create", leadTypes.addLeadTypes);
//leadTypesRoute.get("/list", leadTypes.listLeadTypes);

export default leadTypesRoute;
