import { Router } from "express";

const leadsRoute = Router();

import leads from "../../controllers/leads.controller";

leadsRoute.post("/bulkUpload", leads.addBulkLeads);
leadsRoute.post("/list", leads.listLeads);
leadsRoute.post("/exist/list", leads.listExistLeads);
leadsRoute.get("/filter/list", leads.listLeadFilter);
leadsRoute.get("/get/:id", leads.getLeadById);
leadsRoute.put("/update/:id", leads.updateLead);
leadsRoute.post("/multiAssign", leads.updateMultiAssignee);
leadsRoute.post("/stages/create", leads.createLeadStages);
leadsRoute.get("/leadStage/list", leads.getLeadStages);
leadsRoute.post("/existLeads/create", leads.createLeadFromExisting);
leadsRoute.get("/stageCounts/", leads.getLeadStageCounts);

export default leadsRoute;

