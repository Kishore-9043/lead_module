import { Request, Response, NextFunction } from "express";
import { BaseController } from "./baseController";
import UserService from "../helpers/user.service";
import fileUpload from "express-fileupload";
import fs from "fs";
import path from "path";
import { parseSheetToJSON, saveUploadedFile } from "../utils/common.utils";
import leadsService from "../helpers/lead.service";
import { asyncHandler } from "../utils/async-handler";
import existLeadsService from "../helpers/existLeads.service";

class ExistLeadController {

  listExistLeads = asyncHandler(async (req: Request) => {
    const limit = Number(req.body.limit ?? 10);
    const page = Number(req.body.page ?? 1);
    const searchQuery = (req.body.search ?? "").toString();
    const userId = String(req.body.user_id ?? "");

    const filters = {
      status: req.body.status
        ? req.body.status.toString().split(",")
        : undefined,
      territory: req.body.territory
        ? req.body.territory.toString().split(",")
        : undefined,
      assignee: req.body.assignee
        ? req.body.assignee.toString().split(",")
        : undefined,
      lead_status: req.body.lead_status
        ? req.body.lead_status.toString().split(",")
        : undefined,
    };

    const listLeads = await leadsService.listExistLeadsService(
      limit,
      page,
      searchQuery,
      userId,
      filters
    );

    if (!listLeads) {
      throw new Error("Failed to fetch leads");
    }

    return {
      message: "Leads fetched successfully",
      listLeads,
    };
  });


  getExistLeadById = asyncHandler(async (req: Request) => {
    const uuid = req.params.id;

    if (!uuid) {
      throw new Error("Lead ID is required");
    }

    const lead = await existLeadsService.getExistLeadByIdService(uuid);

    if (!lead) {
      throw new Error("Lead not found");
    }

    return {
      message: "Lead fetched successfully",
      lead,
    };
  });

  updateExistLead = asyncHandler(async (req: Request) => {
    const leadId = req.params.id;
    const updateData = req.body;

    if (!leadId) {
      throw new Error("Lead ID is required");
    }

    const result = await existLeadsService.updateExistLeadService(leadId, updateData);

    return {
      message: "Lead updated successfully",
      data: result.data,
    };
  });
  updateExistingLeads = asyncHandler(async (req: Request) => {
    const { existingLeadIds, updateData } = req.body;

    const userId = (req as any)?.user?.id;

    if (!existingLeadIds) {
      throw new Error("ExistingLead ID(s) are required");
    }

    if (!updateData || Object.keys(updateData).length === 0) {
      throw new Error("Update data is required");
    }

    const result = await existLeadsService.updateExistingLeadsService({
      existingLeadIds,
      updateData,
      userId,
    });

    return {
      message: "ExistingLead(s) updated successfully",
      count: result.count,
      data: result.data,
    };
  });


  // updateMultiAssignee = asyncHandler(async (req: Request) => {
  //   const leadId = req.params.id;
  //   const updateData = req.body;

  //   if (!leadId) {
  //     throw new Error("Lead ID is required");
  //   }

  //   const result = await leadsService.updateMultiAssigneeService(
  //     leadId,
  //     updateData
  //   );

  //   return {
  //     message: "Lead updated successfully",
  //     data: result.data,
  //   };
  // });


  createLeadStages = asyncHandler(async (req: Request) => {
    const roleId = req.params.roleId;
    const payload = req.body;

    if (!roleId) {
      throw new Error("Role ID is required");
    }

    if (!payload.account_type || !payload.stage_of_lead) {
      throw new Error("account_type and stage_of_lead are required");
    }

    const result =
      await leadsService.createLeadStageService(
        roleId,
        payload
      );

    return {
      message: "Lead stages saved successfully",
      data: result,
    };
  });


  getLeadStages = asyncHandler(async (req: Request) => {
    const roleId = req.params.roleId;
    const accountType = req.query.account_type as string;

    if (!roleId) {
      throw new Error("Role ID is required");
    }

    if (!accountType) {
      throw new Error("account_type is required");
    }

    const result =
      await leadsService.getLeadStageByRoleAndAccountService(
        roleId,
        accountType
      );

    return {
      message: "Lead stages fetched successfully",
      data: result,
    };
  });


}

export default new ExistLeadController();

