// services/LeadService.ts
import { LEAD_STAGE } from "../constants";
import { BaseController } from "../controllers/baseController";
import { parseSheetToJSON, saveUploadedFile } from "../utils/common.utils";
import Leads from "../models/leads";
import LeadType from "../models/leadType";
import { Op } from "sequelize";
import { APIError } from "../utils/apiError.utils";
import fileUpload from "express-fileupload";
import pagination from "../utils/pagination";
import { UserRole } from "../models/user_roles";
import { Role } from "../models/role";
import { UpdateLeadDTO } from "../types/leads.dto";

type ListLeadsFilters = {
    status?: string[];
    territory?: string[];
    assignee?: string[];
    toggleSelection?: string;
};


class LeadService extends BaseController {

    async addBulkLeadsService(uploadedFile: fileUpload.UploadedFile) {
        try {

            const { uniqueName, fullPath } = await saveUploadedFile(uploadedFile);

            const sheetData = await parseSheetToJSON(fullPath);

            // for (const row of sheetData) { if (row.lead_type) { const lt = await LeadType.findOne({ where: { name: row.lead_type } }); row.leadTypeId = lt ? lt.uuid : null; } }

            const leadTypes = [...new Set(sheetData.map(row => row.lead_type).filter(Boolean))];

            const leadTypeMap: Record<string, string> = {};

            if (leadTypes.length) {
                const ltRecords = await LeadType.findAll({ where: { name: leadTypes } });
                ltRecords.forEach(lt => { leadTypeMap[lt.name.toLowerCase()] = lt.id; });
            }

            const mappedData = sheetData.map(row => ({
                ...row,
                leadTypeId: row.lead_type ? leadTypeMap[row.lead_type.toLowerCase()] || null : null,
                lead_status: LEAD_STAGE.UN_VERIFIED,
                lead_stage: LEAD_STAGE.UN_VERIFIED,
                status: "PENDING",
                // userId : ""
            }));

            const data = await Leads.bulkCreate(mappedData);

            

            return {
                status: true,
                data: data,
            };

        } catch (error: any) {
            console.error("LeadService addBulkLeadsService error", error);
            throw new APIError(error.message, error.statusCode || 500);
        }
    }

}



export default new LeadService();
