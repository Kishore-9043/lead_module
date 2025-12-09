// services/LeadService.ts
import { LEAD_STAGE } from "../constants";
import { BaseController } from "../controllers/baseController";
import { parseSheetToJSON, saveUploadedFile } from "../helpers/common.helper";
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
                data: {},
            };

        } catch (error: any) {
            console.error("LeadService addBulkLeadsService error", error);
            throw new APIError(error.message, error.statusCode || 500);
        }
    }

    // async listLeadsService(limit: number, page: number, searchQuery: string, userId: string, filters?: ListLeadsFilters) {
    //     try {

    //         // if (!userId) throw new Error("userId is required");

    //         // const userRole = await UserRole.findOne({
    //         //     where: { user_id: userId },
    //         //     include: [{
    //         //         model: Role,
    //         //         where: { is_deleted: false },
    //         //         attributes: ['viewAllLeads', 'viewAssignedLeads'],
    //         //     }],
    //         //     raw: true,
    //         //     nest: true,
    //         // });

    //         // const { viewAllLeads, viewAssignedLeads } = userRole;

    //         let searchCondition = {};

    //         if (searchQuery) {
    //             searchCondition = {
    //                 [Op.or]: [
    //                     { lead_name: { [Op.like]: `%${searchQuery}%` } },
    //                 ],
    //             };
    //         }

    //         let payload: any = {
    //             ...searchCondition,
    //             is_deleted: false,
    //         };

    //         // if (!viewAllLeads && viewAssignedLeads) {
    //         //     payload.assigneeTo = userId;
    //         // }

    //         if (filters?.status && filters.status.length > 0) {
    //             payload.lead_status = { [Op.in]: filters.status };
    //         }
    //         if (filters?.territory && filters.territory.length > 0) {
    //             payload.territory = { [Op.in]: filters.territory };
    //         }
    //         if (filters?.assignee && filters.assignee.length > 0) {
    //             payload.assigneeTo = { [Op.in]: filters.assignee };
    //         }
    //         if (filters?.toggleSelection == "") {
    //             payload.lead_status = { [Op.in]: LEAD_STAGE.VERIFIED };
    //         }


    //         let data: any = await Leads.findAndCountAll({
    //             where: payload,
    //             limit: limit,
    //             // attributes: [
    //             //     "id",
    //             //     "name",
    //             //     "type",
    //             //     "category",
    //             //     "gpo_idn_tag",
    //             // ],
    //         });

    //         const result = pagination.paginationData(limit, page, data);
            
    //         return {
    //             status: true,
    //             data: result,
    //         };
    //     } catch (error) {
    //         console.error("BadgesService getBadgesList", error);
    //         throw new APIError(error.message, error.statusCode);
    //     }
    // }

    // async getLeadFilterService(userId: string) {
    //     try {

    //         // type LeadFilterData = {
    //         //     statuses: string[];
    //         //     territories: string[];
    //         //     assignees: string[];
    //         // };

    //         // if (!userId) throw new Error("userId is required");

    //         // const userRole = await UserRole.findOne({
    //         //     where: { user_id: userId },
    //         //     include: [{
    //         //         model: Role,
    //         //         where: { is_deleted: false },
    //         //         attributes: ['viewAllLeads', 'viewAssignedLeads'],
    //         //     }],
    //         //     raw: true,
    //         //     nest: true,
    //         // });

    //         // if (!userRole) {
    //         //     return { status: true, data: { statuses: [], territories: [], assignees: [] } };
    //         // }

    //         // const { viewAllLeads, viewAssignedLeads } = userRole.role;

    //         const baseWhere: { is_deleted: boolean; assigneeTo?: string } = { is_deleted: false };

    //         // if (!viewAllLeads && viewAssignedLeads) {
    //         //     baseWhere.assigneeTo = userId; 
    //         // } else if (!viewAllLeads && !viewAssignedLeads) {
    //         //     return { status: true, data: { statuses: [], territories: [], assignees: [] } };
    //         // }

    //         const [statuses, territories, assignees] = await Promise.all([
    //             Leads.findAll({ attributes: ['lead_status'], group: ['lead_status'], where: baseWhere, raw: true }),
    //             Leads.findAll({ attributes: ['territory'], group: ['territory'], where: baseWhere, raw: true }),
    //             Leads.findAll({ attributes: ['assigneeTo'], group: ['assigneeTo'], where: baseWhere, raw: true }),
    //         ]);

    //         const filterValues: ListLeadsFilters = {
    //             status: statuses.map(s => s.lead_status).filter(Boolean),
    //             territory: territories.map(t => t.territory).filter(Boolean),
    //             assignee: assignees.map(a => a.assigneeTo).filter(Boolean),
    //         };

    //         return { status: true, data: filterValues };

    //     } catch (error) {
    //         console.error("LeadsService getLeadFilter", error);
    //         throw new APIError(error.message, error.statusCode || 500);
    //     }
    // }

    // async getLeadByIdService(leadId: string) {
    //     try {
    //         if (!leadId) {
    //             throw new APIError("Lead ID is required", 400);
    //         }
    //         const lead = await Leads.findOne({
    //             where: { id: leadId, is_deleted: false },
    //             include: [
    //                 {
    //                     model: LeadType,
    //                     as: "leadType",
    //                     //  attributes: ["id", "name", "description"], 
    //                     required: false,
    //                 }
    //             ]
    //         });

    //         if (!lead) {
    //             throw new APIError("Lead not found", 404);
    //         }
    //         return { status: true, data: lead };

    //     } catch (error: any) {
    //         console.error("LeadsService getLeadById error:", error);
    //         throw new APIError(error.message || "Internal server error", error.statusCode || 500);
    //     }
    // }

    // async updateLeadService(leadId: string, updateData: UpdateLeadDTO) {
    //     try {
    //         if (!leadId) {
    //             throw new APIError("Lead ID is required", 400);
    //         }

    //         const lead = await Leads.findOne({
    //             where: { id: leadId, is_deleted: false },
    //         });

    //         if (!lead) {
    //             throw new APIError("Lead not found", 404);
    //         }
    //         const updatedData = {
    //             ...updateData,
    //             updated_by: updateData.userId,
    //             updated_at: new Date(),
    //         };

    //         await lead.update(updatedData);

    //         const updatedLead = await Leads.findOne({
    //             where: { id: leadId },
    //             include: [
    //                 {
    //                     model: LeadType,
    //                     as: "leadType",
    //                     //  attributes: ["id", "name", "description"],
    //                     required: false,
    //                 },
    //             ],
    //         });

    //         if (!updatedLead) {
    //             throw new APIError("Failed to fetch updated lead", 500);
    //         }

    //         return { status: true, data: updatedLead };

    //     } catch (error: unknown) {
    //         console.error("LeadsService updateLead error:", error);

    //         if (error instanceof APIError) throw error;
    //         if (error instanceof Error) throw new APIError(error.message, 500);

    //         throw new APIError("Internal server error", 500);
    //     }
    // }

    // async updateMultiAssigneeService(leadId: string, updateData: UpdateLeadDTO) {
    //     try {
    //         if (!leadId) {
    //             throw new APIError("Lead ID is required", 400);
    //         }

    //         const lead = await Leads.findOne({
    //             where: { id: leadId, is_deleted: false },
    //         });

    //         if (!lead) {
    //             throw new APIError("Lead not found", 404);
    //         }
    //         const updatedData = {
    //             ...updateData,
    //             updated_by: updateData.userId,
    //             updated_at: new Date(),
    //         };

    //         await lead.update(updatedData);

    //         const updatedLead = await Leads.findOne({
    //             where: { id: leadId },
    //             include: [
    //                 {
    //                     model: LeadType,
    //                     as: "leadType",
    //                     //  attributes: ["id", "name", "description"],
    //                     required: false,
    //                 },
    //             ],
    //         });

    //         if (!updatedLead) {
    //             throw new APIError("Failed to fetch updated lead", 500);
    //         }

    //         return { status: true, data: updatedLead };

    //     } catch (error: unknown) {
    //         console.error("LeadsService updateLead error:", error);

    //         if (error instanceof APIError) throw error;
    //         if (error instanceof Error) throw new APIError(error.message, 500);

    //         throw new APIError("Internal server error", 500);
    //     }
    // }

}



export default new LeadService();
