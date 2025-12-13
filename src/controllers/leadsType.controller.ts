import { Request, Response, NextFunction } from "express";
import { BaseController } from "./baseController";
import leadTypesService from "../helpers/leadTypes.service";
import { asyncHandler } from "../utils/async-handler";

class LeadTypesController {

  addLeadTypes = asyncHandler(async (req: Request) => {
    const body = req.body;

    const addLeadTypes = await leadTypesService.addLeadType(body);

    if (!addLeadTypes?.status) {
      throw new Error("Failed to add lead type");
    }

    return {
      message: "LeadType Created Successfully",
      data: addLeadTypes.data.dataValues,
    };
  });

  listLeadTypes = asyncHandler(async (req: Request) => {
    const limit = Number(req.query.limit ?? 10);
    const page = Number(req.query.page ?? 1);
    const searchQuery = (req.query.search ?? "").toString();

    const result = await leadTypesService.listLeadTypes(
      limit,
      page,
      searchQuery
    );

    if (!result?.status) {
      throw new Error("Failed to fetch lead types");
    }

    return {
      message: "LeadTypes fetched successfully",
      data: result.data,
    };
  });

}


export default new LeadTypesController();
