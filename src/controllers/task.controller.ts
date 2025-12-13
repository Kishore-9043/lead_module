import { Request} from "express";
import { asyncHandler } from "../utils/async-handler";
import TaskService from "../helpers/task.service";
import { Op } from "sequelize";

class taskController {

    create = asyncHandler(async (req: Request) => {
        const values = req.body;
        const createData = {
            title: values.title,
            description: values.description ?? null,
            assignId: values.assignId ?? null,
            relatedToId: values.relatedToId ?? null,
            taskType: values.taskType ?? null,
            status: values.status ?? null,
            priority: values.priority ?? null,
            dueDate: values.dueDate ?? null,
            reminderDate: values.reminderDate ?? null,
        }

        return await TaskService.create(createData);
    });

    findOne = asyncHandler(async (req: Request) => {
        const id = req.params.id;
        const data = await TaskService.findOne({ where: { id } });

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

        if (req.query.taskType) {
            searchQuery.taskType = req.query.taskType;
        }

        return await TaskService.findMany(limit, page,searchQuery);
    });

    update = asyncHandler(async (req: Request) => {
        const id = req.params.id;
        const body = req.body;

        let data = await TaskService.findOne({ where: { id } });
        if (!data) {
            throw new Error("Record not found");
        }
        const updateData = {
            ...body,
            updated_at: new Date()
        }
        return await TaskService.update(id,updateData);
    });

    delete = asyncHandler(async (req: Request) => {
        const id = req.params.id;

        const data = await TaskService.findOne({ where: { id } });
        if (!data) {
            throw new Error("Record not found");
        }

        return await TaskService.delete(id);
    });
}


export default new taskController();