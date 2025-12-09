import { Request, Response, NextFunction } from "express";
import { BaseController } from "./baseController";
import UserService from "../helpers/user.service";
import fileUpload from "express-fileupload";
import fs from "fs";
import path from "path";
import { parseSheetToJSON, saveUploadedFile } from "../helpers/common.helper";
import leadsService from "../services/leads.service";

class LeadController extends BaseController {
  async addBulkLeads(req: Request, res: Response, next: NextFunction) {

    try {

      if (!req.files || !req.files.file) {
        return res.status(400).json({ message: "No files were uploaded." });
      }

      const uploadedFile = req.files.file as fileUpload.UploadedFile;

      const result = await leadsService.addBulkLeadsService(uploadedFile);

      return res.status(200).json({
        message: "File uploaded successfully",
        result,
      });

    } catch (error) {
      console.error("Bulk lead upload error", error);
      next(error);
    }

  }



}
export default new LeadController();
