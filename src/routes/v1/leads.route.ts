import { Router } from "express";

const leadsRoute = Router();

import leads from "../../controllers/leads.controller";

leadsRoute.post("/bulkUpload", leads.addBulkLeads);
leadsRoute.post("/list", leads.listLeads);
leadsRoute.get("/filter/list", leads.listLeadFilter);
leadsRoute.get("/get/:id", leads.getLeadById);
leadsRoute.put("/update/:id", leads.updateLead);
leadsRoute.post("/multiAssign", leads.updateMultiAssignee);

export default leadsRoute;
