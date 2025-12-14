// services/LeadService.ts
import { LEAD_STAGE } from "../constants";
import { BaseController } from "../controllers/baseController";
import Leads from "../models/leads";
import LeadType from "../models/leadType";
import { Op } from "sequelize";
import { APIError } from "../utils/apiError.utils";
import pagination from "../utils/pagination";
import { CreateLeadStageDTO, CreateLeadTypeDTO, UpdateLeadDTO } from "../types/leads.dto";
import ExistLeads from "../models/existLeads";
import { sequelize } from "../config/sequelize";

type ListLeadsFilters = {
    status?: string[];
    territory?: string[];
    assignee?: string[];
    toggleSelection?: string;
};


class ExistLeadService extends BaseController {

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
                        { lead_name: { [Op.like]: `%${searchQuery}%` } },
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
            if (filters?.toggleSelection == "") {
                payload.lead_status = { [Op.in]: LEAD_STAGE.VERIFIED };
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

    async getExistLeadByIdService(leadId: string) {
        try {
            if (!leadId) {
                throw new APIError("Lead ID is required", 400);
            }
            const lead = await ExistLeads.findOne({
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

    async updateExistLeadService(leadId: string, updateData: UpdateLeadDTO) {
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

    async updateExistingLeadsService(payload: {
        existingLeadIds: string | string[];
        updateData: Partial<any>;
        userId?: string;
    }) {
        const transaction = await sequelize.transaction();

        try {
            const { existingLeadIds, updateData, userId } = payload;

            if (!existingLeadIds || !updateData || Object.keys(updateData).length === 0) {
                throw new APIError("ExistingLead IDs and update data are required", 400);
            }

            const ids = Array.isArray(existingLeadIds) ? existingLeadIds : [existingLeadIds];

            const leadsToUpdate = await ExistLeads.findAll({
                where: { id: ids, is_deleted: false },
                transaction,
            });

            if (!leadsToUpdate.length) {
                throw new APIError("No existing leads found to update", 404);
            }

            const updatedLeads = [];
            
            for (const lead of leadsToUpdate) {
                await lead.update(
                    {
                        ...updateData,
                        updated_by: userId || lead.updated_by || null,
                        updated_at: new Date(),
                        is_deleted: true
                    },
                    { transaction }
                );
                updatedLeads.push(lead);
            }

            await transaction.commit();

            return {
                status: true,
                message: "ExistingLead(s) updated successfully",
                count: updatedLeads.length,
                data: updatedLeads,
            };

        } catch (error: any) {
            await transaction.rollback();
            console.error("updateExistingLeadsService error:", error);

            throw new APIError(
                error.message || "Internal server error",
                error.statusCode || 500
            );
        }
    }

}



export default new ExistLeadService();
