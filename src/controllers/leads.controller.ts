import { Request, Response, NextFunction } from "express";
import { BaseController } from "./baseController";
import UserService from "../helpers/user.service";
import fileUpload from "express-fileupload";
import fs from "fs";
import path from "path";
import { parseSheetToJSON, saveUploadedFile } from "../utils/common.utils";
import leadsService from "../helpers/lead.service";
import { asyncHandler } from "../utils/async-handler";

class LeadController {

  addBulkLeads = asyncHandler(async (req: Request) => {

    if (!req.files || !req.files.file) {
      throw new Error("No files were uploaded.");
    }

    const uploadedFile = req.files.file as fileUpload.UploadedFile;

    const result = await leadsService.addBulkLeadsService(uploadedFile);

    return {
      message: "File uploaded successfully",
      file: "",
      result
    };
  });


  createLeads = asyncHandler(async (req: Request) => {

    if (!req.files || !req.files.file) {
      throw new Error("No files were uploaded.");
    }

    const uploadedFile = req.files.file as fileUpload.UploadedFile;

    const result = await leadsService.addBulkLeadsService(uploadedFile);

    return {
      message: "File uploaded successfully",
      file: "",
      result
    };
  });

  listLeads = asyncHandler(async (req: Request) => {
    const limit = Number(req.body.limit ?? 10);
    const page = Number(req.body.page ?? 1);
    const searchQuery = (req.body.search ?? "").toString();
    const userId = String(req.body.user_id ?? "");

    const filters = {
      status: req.body.status ? req.body.status.toString().split(",") : undefined,
      territory: req.body.territory ? req.body.territory.toString().split(",") : undefined,
      assignee: req.body.assignee ? req.body.assignee.toString().split(","): undefined,
    };

    const listLeads = await leadsService.listLeadsService(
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

  listLeadFilter = asyncHandler(async (req: Request) => {

    const userId = String(req.query.user_id);

    if (!userId) {
      throw new Error("User ID is required");
    }

    const vendorCheck = await leadsService.getLeadFilterService(userId);

    return {
      message: "Lead types fetched successfully",
      vendorCheck,
    };
  });

  getLeadById = asyncHandler(async (req: Request) => {
    const uuid = req.params.id;

    if (!uuid) {
      throw new Error("Lead ID is required");
    }

    const lead = await leadsService.getLeadByIdService(uuid);

    if (!lead) {
      throw new Error("Lead not found");
    }

    return {
      message: "Lead fetched successfully",
      lead,
    };
  });

  updateLead = asyncHandler(async (req: Request) => {
    const leadId = req.params.id;
    const updateData = req.body;

    if (!leadId) {
      throw new Error("Lead ID is required");
    }

    const result = await leadsService.updateLeadService(leadId, updateData);

    return {
      message: "Lead updated successfully",
      data: result.data,
    };
  });

  updateMultiAssignee = asyncHandler(async (req: Request) => {
    const { leadIds, userIds, updatedBy } = req.body;
  
    if (!leadIds || !userIds) {
      throw new Error("leadIds, userIds, and updatedBy are required");
    }
  
    const result = await leadsService.updateMultiAssigneeService(
      leadIds,
      userIds,
      updatedBy
    );
  
    return {
      message: "Lead(s) updated successfully",
      data: result.data,
    };
  });
  


  createLeadStages = asyncHandler(async (req: Request) => {
    const roleId = req.body.roleId;
    const payload = req.body;

    if (!roleId) {
      throw new Error("Role ID is required");
    }

    if (!payload.account_type || !payload.stage_of_lead) {
      throw new Error("account_type and stage_of_lead are required");
    }

    const result =  await leadsService.createLeadStageService(roleId,payload);

    return {
      message: "Lead stages saved successfully",
      data: result,
    };
  });


  getLeadStages = asyncHandler(async (req: Request) => {
    const roleId = req.query.roleId as string;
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

  createLeadFromExisting = asyncHandler(async (req: Request) => {
    const { existingLeadIds } = req.body;
  
    // If user info comes from auth middleware
    const userId = (req as any)?.user?.id;
  
    if (!existingLeadIds) {
      throw new Error("Existing Lead ID(s) are required");
    }
  
    const result = await leadsService.createLeadFromExistingService({
      existingLeadIds,
      userId,
    });
  
    return {
      message: "Lead(s) created successfully",
      count: result.count,
      data: result.data,
    };
  });

  getLeadStageCounts = asyncHandler(async (req: Request) => {
    const userId = (req as any)?.user?.id;

    const accountType = req.query.account_type as string | undefined;


    const result = await leadsService.leadStageCountService(userId, accountType);

    return {
      message: "Lead stage counts fetched successfully",
      data: result.data,
    };
  });
  


}

export default new LeadController();

