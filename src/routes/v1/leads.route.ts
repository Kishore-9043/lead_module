import { Router } from "express";

const leadsRoute = Router();

import leads from "../../controllers/leads.controller";

leadsRoute.post("/bulkUpload", leads.addBulkLeads);

export default leadsRoute;
