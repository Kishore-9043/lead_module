import { BaseController } from "../controllers/baseController";
import { Product } from "../models/product";
import { APIError } from "../utils/apiError.utils";
import { CreateProductDTO } from "../types/product";
import pagination from "../utils/pagination";

class ProductService extends BaseController {
  async create(createData: CreateProductDTO) {
    try {
      let data = await Product.create(createData);
      return data;
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findOne(where: any) {
    try {
      let data = await Product.findOne(where);
      return data;
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findMany(limit: number, page:number, searchQuery:any) {
    try {

      let data: any = await Product.findAndCountAll({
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

  async update(id: string,updateData: CreateProductDTO) {
    try {
      return await Product.update(updateData, {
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

      return await Product.update(deleteData, {
        where: { id }
      });
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }
}

export default new ProductService();