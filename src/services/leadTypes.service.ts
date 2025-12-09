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

}

export default new LeadTypesService();