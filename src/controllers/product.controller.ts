import { Request} from "express";
import { asyncHandler } from "../utils/async-handler";
import ProductService from "../helpers/product.service";
import { Op } from "sequelize";

class productController {

    create = asyncHandler(async (req: Request) => {
        const values = req.body;
        const createData = {
            name: values.name,
            category: values.category,
            description: values.description ?? null,
        }

        return await ProductService.create(createData);
    });

    findOne = asyncHandler(async (req: Request) => {
        const id = req.params.id;
        const data = await ProductService.findOne({ where: { id } });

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
        return await ProductService.findMany(limit, page,searchQuery);
    });

    update = asyncHandler(async (req: Request) => {
        const id = req.params.id;
        const body = req.body;

        let data = await ProductService.findOne({ where: { id } });
        if (!data) {
            throw new Error("Record not found");
        }
        const updateData = {
            ...body,
            updated_at: new Date()
        }
        return await ProductService.update(id,updateData);
    });

    delete = asyncHandler(async (req: Request) => {
        const id = req.params.id;

        const data = await ProductService.findOne({ where: { id } });
        if (!data) {
            throw new Error("Record not found");
        }

        return await ProductService.delete(id);
    });
}


export default new productController();