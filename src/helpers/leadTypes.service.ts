import { BaseController } from "../controllers/baseController";
import { Users } from "../models/users";
import { APIError } from "../utils/apiError.utils";
import { CreateLeadTypeDTO } from "../types/leads.dto";
import { Op } from "sequelize";
import pagination from "../utils/pagination";
import LeadType from "../models/leadType";

class LeadTypesService extends BaseController {
    async addLeadType(body: CreateLeadTypeDTO) {
        try {
            let data = await LeadType.create(body);
            console.log("wqefqw", data)
            return { status: true, data: data };
        } catch (error) {
            console.log("error" , error)
            throw new APIError(error.message, error.statusCode);
        }
    }

    async listLeadTypes(limit: number, page: number, searchQuery: string) {

        try {

            let searchCondition = {};

            // search query
            if (searchQuery) {
                searchCondition = {
                    [Op.or]: [
                        { name: { [Op.like]: `%${searchQuery}%` } },
                    ],
                };
            }

            // handle payload
            let payload: any = {
                ...searchCondition,
                is_deleted: false,
            };

            let data: any = await LeadType.findAndCountAll({
                where: payload,
                limit: limit,
                attributes: [
                    "id",
                    "name",
                    "type",
                    "category",
                    "gpo_idn_tag",
                ],
            });

            const result = pagination.paginationData(limit, page, data);
            console.log("232    q" ,result )
            return {
                status: true,
                data: result,
            };
        } catch (error) {
            console.error("BadgesService getBadgesList", error);
            throw new APIError(error.message, error.statusCode);
        }
    }
}

export default new LeadTypesService();