 import { BaseController } from "../controllers/baseController";
 import { Task } from "../models/task";
 import { APIError } from "../utils/apiError.utils";
 import { CreateTaskDTO } from "../types/task";
 import pagination from "../utils/pagination";
 
 class TaskService extends BaseController {
   async create(createData: CreateTaskDTO) {
     try {
       let data = await Task.create(createData);
       return data;
     } catch (error) {
       throw new APIError(error.message, error.statusCode);
     }
   }
 
   async findOne(where: any) {
     try {
       let data = await Task.findOne(where);
       return data;
     } catch (error) {
       throw new APIError(error.message, error.statusCode);
     }
   }
 
   async findMany(limit: number, page:number, searchQuery:any) {
     try {
 
       let data: any = await Task.findAndCountAll({
         where: searchQuery,
         limit: limit,
       });
 
       const result = pagination.paginationData(limit, page, data);
 
       return result;
     } catch (error) {
       console.error("BadgesService getBadgesList", error);
       throw new APIError(error.message, error.statusCode);
     }
   }
 
   async update(id: string,updateData: CreateTaskDTO) {
     try {
       return await Task.update(updateData, {
         where: { id }
       });
     } catch (error) {
       throw new APIError(error.message, error.statusCode);
     }
   }
 
   async delete(id: string) {
     try {
       const deleteData = {
           is_deleted: true,
           deleted_at: new Date()
       }
 
       return await Task.update(deleteData, {
         where: { id }
       });
     } catch (error) {
       throw new APIError(error.message, error.statusCode);
     }
   }
 }
 
 export default new TaskService();