import { Request, Response, NextFunction } from "express";
import { BaseController } from "./baseController";
import UserService from "../helpers/user.service";
import fileUpload from "express-fileupload";
import fs from "fs";
import path from "path";
import { parseSheetToJSON, saveUploadedFile } from "../utils/common.utils";
import leadsService from "../services/leads.service";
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

}

export default new LeadController();

