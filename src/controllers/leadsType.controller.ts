import { Request, Response, NextFunction } from "express";
import { BaseController } from "./baseController";
import leadTypesService from "../services/leadTypes.service";

class LeadTypesController extends BaseController {
  async addLeadTypes(req: Request, res: Response, next: NextFunction) {

    try {

      let body = req.body;

      let addLeadTypes = await leadTypesService.addLeadType(body);

      if (!addLeadTypes.status) {
        return await this.errors(
          req,
          res,
          this.status.HTTP_BAD_REQUEST,
          this.exceptions.badRequestErr(req, "Failed to add user")
        );
      } else {
        return await this.success(
          req,
          res,
          this.status.HTTP_OK,
          addLeadTypes.data.dataValues,
          "LeadType Created Successfully"
        );
      }
    } catch (error) {
      console.error("Create Lead Type error", error);
      next(error);
    }

  }
  

}

export default new LeadTypesController();
