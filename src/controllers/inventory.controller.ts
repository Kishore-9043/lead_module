import { Request} from "express";
import { asyncHandler } from "../utils/async-handler";
import InventoryService from "../helpers/inventory.service"; 
import { Op } from "sequelize";

class inventoryController {

    create = asyncHandler(async (req: Request) => {
        const body = req.body;
        const createData = {
            ...body,
            created_at: new Date()
        }
        return await InventoryService.create(createData);
    });

    findOne = asyncHandler(async (req: Request) => {
        const id = req.params.id;
        const data = await InventoryService.findOne({ where: { id } });

        if (!data) {
            throw new Error("Record not found")
        }
        return data;
    });

    findMany = asyncHandler(async (req: Request) => {
        const limit = Number(req.query.limit ?? 10);
        const page = Number(req.query.page ?? 1);
        const searchQuery: any = {
            is_deleted: false,
        };

        if(req.query.search){
            const q = `%${req.query.search}%`;
            searchQuery[Op.or] = [
                { name: { [Op.iLike ?? Op.like]: q } }, 
                { description: { [Op.iLike ?? Op.like]: q } },
            ];
        }

        if (req.query.status) {
            searchQuery.status = req.query.status;
        }

        if (req.query.priority) {
            searchQuery.priority = req.query.priority;
        }

        if (req.query.InventoryType) {
            searchQuery.InventoryType = req.query.InventoryType;
        }

        return await InventoryService.findMany(limit, page,searchQuery);
    });

    update = asyncHandler(async (req: Request) => {
        const id = req.params.id;
        const body = req.body;

        let data = await InventoryService.findOne({ where: { id } });
        if (!data) {
            throw new Error("Record not found");
        }
        const updateData = {
            ...body,
            updated_at: new Date()
        }
        return await InventoryService.update(id,updateData);
    });

    delete = asyncHandler(async (req: Request) => {
        const id = req.params.id;

        const data = await InventoryService.findOne({ where: { id } });
        if (!data) {
            throw new Error("Record not found");
        }

        return await InventoryService.delete(id);
    });
}


export default new inventoryController();