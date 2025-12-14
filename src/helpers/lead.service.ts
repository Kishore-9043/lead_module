// services/LeadService.ts
import { LEAD_STAGE } from "../constants";
import { BaseController } from "../controllers/baseController";
import { parseSheetToJSON, saveUploadedFile } from "../utils/index.utils";
import Leads from "../models/leads";
import LeadType from "../models/leadType";
import { Op } from "sequelize";
import { APIError } from "../utils/apiError.utils";
import fileUpload from "express-fileupload";
import pagination from "../utils/pagination";
import { UserRole } from "../models/user_roles";
import { Role } from "../models/role";
import { CreateLeadStageDTO, CreateLeadTypeDTO, UpdateLeadDTO } from "../types/leads.dto";
import LeadStageMapping from "../models/leadStageMapping";
import ExternalService from "../apiServices/externalServices";
import { CheckLeadDuplicatesAI } from "../config/externalAPI";
import ExistLeads from "../models/existLeads";
import { sequelize } from "../config/sequelize";

type ListLeadsFilters = {
    status?: string[];
    leadStage?: string[];
    territory?: string[];
    assignee?: string[];
    lead_status?: string[];
    toggleSelection?: string;
};


class LeadService extends BaseController {

    async addBulkLeadsService(uploadedFile: fileUpload.UploadedFile) {
        try {

            const { uniqueName, fullPath } = await saveUploadedFile(uploadedFile);

            const sheetData = await parseSheetToJSON(fullPath);

            // for (const row of sheetData) { if (row.lead_type) { const lt = await LeadType.findOne({ where: { name: row.lead_type } }); row.leadTypeId = lt ? lt.uuid : null; } }

            const leadTypes = [...new Set(sheetData.map(row => row.account_type).filter(Boolean))];

            const leadTypeMap: Record<string, string> = {};

            if (leadTypes.length) {

                const ltRecords = await LeadType.findAll({ where: { name: leadTypes } });

                ltRecords.forEach(lt => { leadTypeMap[lt.name.toLowerCase()] = lt.id; });

            }

            const CheckLeadDuplicateAI = await ExternalService.CheckLeadDuplicateAI(sheetData)

            // console.log("CheckLeadDuplicateAI", CheckLeadDuplicateAI.status)

            const mappedData = sheetData.map(row => ({
                ...row,
                accountTypeId: row.account_type ? leadTypeMap[row.account_type.toLowerCase()] || null : null,
                // lead_status: LEAD_STAGE.UN_VERIFIED,
                lead_stage: LEAD_STAGE.UN_VERIFIED,
                // status: "PENDING",
                // userId : ""
            }));

            const data = await Leads.bulkCreate(mappedData);

            const ExistmappedData = sheetData.map(row => ({
                ...row,
                accountTypeId: row.account_type ? leadTypeMap[row.account_type.toLowerCase()] || null : null,
                lead_status: "PARTIAL_MATCH",
                lead_stage: LEAD_STAGE.UN_VERIFIED,
                //status: "TOTAL_MATCH",
                // userId : ""
            }));

            const existLeads = await ExistLeads.bulkCreate(ExistmappedData);

            return {
                status: true,
                data: data,
            };

        } catch (error: any) {
            console.error("LeadService addBulkLeadsService error", error);
            throw new APIError(error.message, error.statusCode || 500);
        }
    }

    async listLeadsService(limit: number, page: number, searchQuery: string, userId: string, filters?: ListLeadsFilters) {
        try {

            // if (!userId) throw new Error("userId is required");

            // const userRole = await UserRole.findOne({
            //     where: { user_id: userId },
            //     include: [{
            //         model: Role,
            //         where: { is_deleted: false },
            //         attributes: ['viewAllLeads', 'viewAssignedLeads'],
            //     }],
            //     raw: true,
            //     nest: true,
            // });

            // const { viewAllLeads, viewAssignedLeads } = userRole;

            let searchCondition = {};

            if (searchQuery) {
                searchCondition = {
                    [Op.or]: [
                        { account_name: { [Op.like]: `%${searchQuery}%` } },
                        { email: { [Op.like]: `%${searchQuery}%` } },
                    ],
                };
            }

            let payload: any = {
                ...searchCondition,
                is_deleted: false,
            };

            // if (!viewAllLeads && viewAssignedLeads) {
            //     payload.assigneeTo = userId;
            // }

            if (filters?.status && filters.status.length > 0) {
                payload.lead_status = { [Op.in]: filters.status };
            }
            if (filters?.territory && filters.territory.length > 0) {
                payload.territory = { [Op.in]: filters.territory };
            }
            if (filters?.assignee && filters.assignee.length > 0) {
                payload.assigneeTo = { [Op.in]: filters.assignee };
            }
            if (filters?.toggleSelection == "") {
                payload.lead_status = { [Op.in]: LEAD_STAGE.VERIFIED };
            }


            let data: any = await Leads.findAndCountAll({
                where: payload,
                limit: limit,
                // attributes: [
                //     "id",
                //     "name",
                //     "type",
                //     "category",
                //     "gpo_idn_tag",
                // ],
            });

            const result = pagination.paginationData(limit, page, data);

            return {
                status: true,
                data: result,
            };
        } catch (error) {
            console.error("BadgesService getBadgesList", error);
            throw new APIError(error.message, error.statusCode);
        }
    }

    async listExistLeadsService(limit: number, page: number, searchQuery: string, userId: string, filters?: ListLeadsFilters) {
        try {

            // if (!userId) throw new Error("userId is required");

            // const userRole = await UserRole.findOne({
            //     where: { user_id: userId },
            //     include: [{
            //         model: Role,
            //         where: { is_deleted: false },
            //         attributes: ['viewAllLeads', 'viewAssignedLeads'],
            //     }],
            //     raw: true,
            //     nest: true,
            // });

            // const { viewAllLeads, viewAssignedLeads } = userRole;

            let searchCondition = {};

            if (searchQuery) {
                searchCondition = {
                    [Op.or]: [
                        { account_name: { [Op.like]: `%${searchQuery}%` } },
                    ],
                };
            }

            let payload: any = {
                ...searchCondition,
                is_deleted: false,
            };

            // if (!viewAllLeads && viewAssignedLeads) {
            //     payload.assigneeTo = userId;
            // }

            if (filters?.status && filters.status.length > 0) {
                payload.status = { [Op.in]: filters.status };
            }
            if (filters?.territory && filters.territory.length > 0) {
                payload.territory = { [Op.in]: filters.territory };
            }
            if (filters?.assignee && filters.assignee.length > 0) {
                payload.assigneeTo = { [Op.in]: filters.assignee };
            }
            if (filters?.lead_status && filters.lead_status.length > 0) {
                payload.lead_status = { [Op.in]: filters.lead_status };
            }


            let data: any = await ExistLeads.findAndCountAll({
                where: payload,
                limit: limit,
                // attributes: [
                //     "id",
                //     "name",
                //     "type",
                //     "category",
                //     "gpo_idn_tag",
                // ],
            });

            const result = pagination.paginationData(limit, page, data);

            return {
                status: true,
                data: result,
            };
        } catch (error) {
            console.error("BadgesService getBadgesList", error);
            throw new APIError(error.message, error.statusCode);
        }
    }

    async getLeadFilterService(userId: string) {
        try {

            // type LeadFilterData = {
            //     statuses: string[];
            //     territories: string[];
            //     assignees: string[];
            // };

            // if (!userId) throw new Error("userId is required");

            // const userRole = await UserRole.findOne({
            //     where: { user_id: userId },
            //     include: [{
            //         model: Role,
            //         where: { is_deleted: false },
            //         attributes: ['viewAllLeads', 'viewAssignedLeads'],
            //     }],
            //     raw: true,
            //     nest: true,
            // });

            // if (!userRole) {
            //     return { status: true, data: { statuses: [], territories: [], assignees: [] } };
            // }

            // const { viewAllLeads, viewAssignedLeads } = userRole.role;

            const baseWhere: { is_deleted: boolean; assigneeTo?: string } = { is_deleted: false };

            // if (!viewAllLeads && viewAssignedLeads) {
            //     baseWhere.assigneeTo = userId; 
            // } else if (!viewAllLeads && !viewAssignedLeads) {
            //     return { status: true, data: { statuses: [], territories: [], assignees: [] } };
            // }

            const [statuses, territories, assignees] = await Promise.all([
                Leads.findAll({ attributes: ['lead_stage'], group: ['lead_stage'], where: baseWhere, raw: true }),
                Leads.findAll({ attributes: ['territory'], group: ['territory'], where: baseWhere, raw: true }),
                Leads.findAll({ attributes: ['assigneeTo'], group: ['assigneeTo'], where: baseWhere, raw: true }),
            ]);

            const filterValues: ListLeadsFilters = {
                leadStage: statuses.map(s => s.lead_stage).filter(Boolean),
                territory: territories.map(t => t.territory).filter(Boolean),
                assignee: assignees.map(a => a.assigneeTo).filter(Boolean),
            };

            return { status: true, data: filterValues };

        } catch (error) {
            console.error("LeadsService getLeadFilter", error);
            throw new APIError(error.message, error.statusCode || 500);
        }
    }

    async getLeadByIdService(leadId: string) {
        try {
            if (!leadId) {
                throw new APIError("Lead ID is required", 400);
            }
            const lead = await Leads.findOne({
                where: { id: leadId, is_deleted: false },
                include: [
                    {
                        model: LeadType,
                        as: "leadType",
                        //  attributes: ["id", "name", "description"], 
                        required: false,
                    }
                ]
            });

            if (!lead) {
                throw new APIError("Lead not found", 404);
            }
            return { status: true, data: lead };

        } catch (error: any) {
            console.error("LeadsService getLeadById error:", error);
            throw new APIError(error.message || "Internal server error", error.statusCode || 500);
        }
    }

    async updateLeadService(leadId: string, updateData: UpdateLeadDTO) {
        try {
            if (!leadId) {
                throw new APIError("Lead ID is required", 400);
            }

            const lead = await Leads.findOne({
                where: { id: leadId, is_deleted: false },
            });

            if (!lead) {
                throw new APIError("Lead not found", 404);
            }
            const updatedData = {
                ...updateData,
                updated_by: updateData.userId,
                updated_at: new Date(),
            };

            await lead.update(updatedData);

            const updatedLead = await Leads.findOne({
                where: { id: leadId },
                include: [
                    {
                        model: LeadType,
                        as: "leadType",
                        //  attributes: ["id", "name", "description"],
                        required: false,
                    },
                ],
            });

            if (!updatedLead) {
                throw new APIError("Failed to fetch updated lead", 500);
            }

            return { status: true, data: updatedLead };

        } catch (error: unknown) {
            console.error("LeadsService updateLead error:", error);

            if (error instanceof APIError) throw error;
            if (error instanceof Error) throw new APIError(error.message, 500);

            throw new APIError("Internal server error", 500);
        }
    }

    async updateMultiAssigneeService(leadIds: string | string[], userIds: string | string[], updatedBy: string) {
        try {
            if (!leadIds || !userIds) {
                throw new APIError("Lead IDs and User IDs are required", 400);
            }

            const leadIdArray = Array.isArray(leadIds) ? leadIds : [leadIds];
            const userIdArray = Array.isArray(userIds) ? userIds : [userIds];


            const leads = await Leads.findAll({
                where: { id: leadIdArray, is_deleted: false },
            });

            if (!leads.length) {
                throw new APIError("Leads not found", 404);
            }


            for (let i = 0; i < leadIdArray.length; i++) {

                const lead = leads.find(l => l.id === leadIdArray[i]);

                if (!lead) continue;

                const userId = userIdArray[i] || userIdArray[0];

                await lead.update({
                    assigneeTo: userId,
                    updated_by: updatedBy,
                    updated_at: new Date(),
                });

            }

            const updatedLeads = await Leads.findAll({
                where: { id: leadIdArray },
                include: [{ model: LeadType, as: "leadType", required: false }],
            });

            return { status: true, data: updatedLeads };
        } catch (error: unknown) {
            console.error("updateMultiAssigneeService error:", error);

            if (error instanceof APIError) throw error;
            if (error instanceof Error) throw new APIError(error.message, 500);

            throw new APIError("Internal server error", 500);
        }
    }

    async createLeadStageService(roleId: string, updateData: CreateLeadStageDTO) {
        try {

            let mapping = await LeadStageMapping.findOne({
                where: { role_id: roleId, account_type: updateData.account_type, is_active: true, is_deleted: false, },
            });

            if (mapping) {
                await mapping.update({ stage_of_lead: updateData.stage_of_lead });
            } else {
                mapping = await LeadStageMapping.create({
                    role_id: roleId,
                    account_type: updateData.account_type,
                    stage_of_lead: updateData.stage_of_lead,
                });
            }

            return { status: true, data: mapping };
        } catch (error: any) {
            console.error("LeadStageMappingService createLeadStageService error:", error);
            throw new APIError(error.message || "Internal server error", error.statusCode || 500);
        }
    }

    async getLeadStageByRoleAndAccountService(roleId: string, accountType: string) {
        try {
            if (!roleId) {
                throw new APIError("Role ID is required", 400);
            }

            if (!accountType) {
                throw new APIError("Account type is required", 400);
            }

            const mapping = await LeadStageMapping.findOne({
                where: {
                    role_id: roleId,
                    account_type: accountType,
                    is_active: true,
                    is_deleted: false,
                },
            });

            if (!mapping) {
                throw new APIError("Lead stages not found", 404);
            }

            return { status: true, data: mapping };

        } catch (error: any) {
            console.error("LeadStageMappingService getLeadStageByRoleAndAccountService error:", error);
            throw new APIError(
                error.message || "Internal server error",
                error.statusCode || 500
            );
        }
    }

    async createLeadFromExistingService(payload: { existingLeadIds: string | string[]; userId?: string; }) {
        const transaction = await sequelize.transaction();

        try {
            const { existingLeadIds, userId } = payload;

            if (!existingLeadIds) {
                throw new APIError("Existing Lead ID(s) required", 400);
            }

            const ids = Array.isArray(existingLeadIds) ? existingLeadIds : [existingLeadIds];

            const existingLeads = await ExistLeads.findAll({
                where: {
                    id: ids,
                    is_deleted: false,
                },
                transaction,
            });

            if (!existingLeads.length) {
                throw new APIError("No existing leads found", 404);
            }

            const leadsPayload = existingLeads.map((el: any) => {
                const data = el.get({ plain: true });

                const {
                    id,
                    is_deleted,
                    deleted_at,
                    deleted_by,
                    created_at,
                    updated_at,
                    ...leadData
                } = data;

                return {
                    ...leadData,
                    created_by: userId || leadData.created_by || null,
                    is_active: true,
                    is_deleted: false,
                };
            });


            const createdLeads = await Leads.bulkCreate(leadsPayload, {
                transaction,
                returning: true,
            });


            await ExistLeads.update(
                {
                    is_deleted: true,
                    deleted_at: new Date(),
                    deleted_by: userId || null,
                },
                {
                    where: { id: ids },
                    transaction,
                }
            );

            await transaction.commit();

            return {
                status: true,
                message: "Lead(s) created successfully",
                count: createdLeads.length,
                data: createdLeads,
            };

        } catch (error: any) {
            await transaction.rollback();
            console.error("createLeadFromExistingService error:", error);

            throw new APIError(
                error.message || "Internal server error",
                error.statusCode || 500
            );
        }
    }

    async leadStageCountService(userId?: string, accountType?: string) {
        try {
            const whereCondition: any = {
                is_deleted: false,
            };

            if (userId) {
                whereCondition.assigneeTo = userId; 
            }
            if (accountType) {
                whereCondition.account_type = accountType;
              }

            const startOfMonth = new Date();
            startOfMonth.setDate(1);
            startOfMonth.setHours(0, 0, 0, 0);

            
            const totalLeads = await Leads.count({
                where: whereCondition,
            });

            
            const thisMonthLeads = await Leads.count({
                where: {
                    ...whereCondition,
                    created_at: {
                        [Op.gte]: startOfMonth,
                    },
                },
            });

            
            const stageCounts = await Leads.findAll({
                where: whereCondition,
                attributes: [
                    'lead_stage',
                    [sequelize.fn('COUNT', sequelize.col('lead_stage')), 'count'],
                ],
                group: ['lead_stage'],
                raw: true,
            });

            return {
                status: true,
                data: {
                    totalLeads,
                    thisMonthLeads,
                    stageCounts,
                },
            };
        } catch (error: any) {
            console.error("leadDashboardSummaryService error:", error);
            throw new APIError(
                error.message || "Internal server error",
                error.statusCode || 500
            );
        }
    }


}



export default new LeadService();
