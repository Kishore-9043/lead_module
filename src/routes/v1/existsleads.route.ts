import { Router } from "express";

const existleadsRoute = Router();

import existLeads from "../../controllers/existLeads.controller";

existleadsRoute.post("/partialDuplicates/list", existLeads.listExistLeads);
existleadsRoute.post("/totalDuplicates/list", existLeads.listExistLeads);
existleadsRoute.get("/get/:id", existLeads.getExistLeadById);
existleadsRoute.put("/update/:id", existLeads.updateExistLead);
existleadsRoute.post("/rejectExists", existLeads.updateExistingLeads);
export default existleadsRoute;

