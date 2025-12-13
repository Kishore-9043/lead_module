import { sequelize } from '../config/sequelize';
import { Transaction } from 'sequelize';
import { BaseController } from "../controllers/baseController";
import { Inventory } from "../models/inventory";
import { APIError } from "../utils/apiError.utils";
import { CreateInventoryDTO } from "../types/inventory";
import pagination from "../utils/pagination";
import { InventoryCategory } from '../models/inventory_category';
import { Product } from '../models/product';

class InventoryService extends BaseController {
  async create(createData: CreateInventoryDTO) {
    const t: Transaction = await sequelize.transaction();
    try {
      const { Category, ...inventoryData } = createData;
      const inventory = await Inventory.create(inventoryData, {
        transaction: t,
      });
      if (Array.isArray(Category) && Category.length > 0) {
        const categoryRows = Category.map((item) => ({
          inventory_id: inventory.id,
          lead_type: item.lead_type,
          base_price: item.base_price,
          special_price: item.special_price,
          difference: item.difference,
        }));

        await InventoryCategory.bulkCreate(categoryRows, { transaction: t });
      }
      await t.commit();
      return await Inventory.findByPk(inventory.id, {
        include: [
          'inventoryCategoryAttributes',
        ]
      });
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findOne(where: any) {
    try {
      let data = await Inventory.findOne({
        ...where,
        include: [
          'inventoryCategoryAttributes',
        ]
      });
      return data;
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findMany(limit: number, page: number, searchQuery: any) {
    try {

      const data: any = await Inventory.findAndCountAll({
        where: searchQuery,
        limit,
        attributes: {
          include: [
            [
              sequelize.literal(`(
                SELECT JSON_OBJECT('id', p.id, 'name', p.name, 'category', p.category)
                FROM products p
                WHERE p.id = \`Inventory\`.\`product_id\`
                LIMIT 1
              )`),
              'product'
            ]
          ]
        }
      });

      const result = pagination.paginationData(limit, page, data);

      return result;
    } catch (error) {
      console.error("BadgesService getBadgesList", error);
      throw new APIError(error.message, error.statusCode);
    }
  }

  async update(id: string, updateData: CreateInventoryDTO) {
    const t = await sequelize.transaction();
    try {
      const { Category, ...inventoryData } = updateData;
      const [updatedRows] = await Inventory.update(inventoryData, {
        where: { id },
        transaction: t,
      });
      if (updatedRows === 0) {
        throw new APIError('Inventory not found', 404);
      }
      if (Category) {
        await InventoryCategory.destroy({
          where: { inventory_id: id },
          transaction: t,
        });

        if (Array.isArray(Category) && Category.length > 0) {
          const newCategoryRows = Category.map((item) => ({
            inventory_id: id,
            lead_type: item.lead_type,
            base_price: item.base_price,
            special_price: item.special_price,
            difference: item.difference,
          }));

          await InventoryCategory.bulkCreate(newCategoryRows, {
            transaction: t,
          });
        }
      }

      await t.commit();

      return await Inventory.findByPk(id, {
        include: [
          'inventoryCategoryAttributes',
        ]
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

      return await Inventory.update(deleteData, {
        where: { id }
      });
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }
}

export default new InventoryService();