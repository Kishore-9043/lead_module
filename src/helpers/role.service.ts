import { BaseController } from "../controllers/baseController";
import { Role } from "../models/role";
import { APIError } from "../utils/apiError.utils";
import { CreateRoleDTO, CreateRoleRequest } from "../types/role";
import pagination from "../utils/pagination";
import { RolePermission } from "../models/role_permissions";
import { RoleAttribute } from "../models/role_attributes";
import { sequelize } from "../config/sequelize";
import { Attribute } from "../models/attribute";
import { Permission } from "../models/permissions";

class RoleService extends BaseController {
  async create(createData: CreateRoleDTO, values: CreateRoleRequest) {
    const transaction = await sequelize.transaction();

    try {
      // 1. Create Role
      const role = await Role.create(createData, { transaction });

      // 2. Prepare Attribute Data
      const attributeData = values.permissions.map((p) => ({
        role_id: role.id,
        attribute_id: p.attribute_id,
      }));

      // 3. Prepare Role Permission Data (permission_id is array)
      const rolePermissionData = values.permissions.flatMap((p) =>
        p.permission_id.map((permission) => ({
          role_id: role.id,
          permission_id: permission,
        }))
      );

      console.log("RolePermission:", RolePermission);
      console.log("RoleAttribute:", RoleAttribute);

      // 4. Bulk Insert
      await RoleAttribute.bulkCreate(attributeData, { transaction });
      await RolePermission.bulkCreate(rolePermissionData, { transaction });

      await transaction.commit();
      return role;
    } catch (error) {
      await transaction.rollback();
      console.log(error);
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findOne(where: any) {
    try {
      let data = await Role.findOne(where);
      return data;
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findMany(limit: number, page: number, searchQuery: any) {
    try {
      let data: any = await Role.findAndCountAll({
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

  async update(id: string, updateData: CreateRoleDTO) {
    try {
      return await Role.update(updateData, {
        where: { id },
      });
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async delete(id: string) {
    try {
      const deleteData = {
        is_deleted: true,
        deleted_at: new Date(),
      };

      return await Role.update(deleteData, {
        where: { id },
      });
    } catch (error) {
      throw new APIError(error.message, error.statusCode);
    }
  }

  async findManyForDropdown(searchQuery: any) {
    try {
      let result: any = await Role.findAll({
        where: searchQuery,
        attributes: ["id", "name"],
      });

      return result;
    } catch (error) {
      console.error("BadgesService getBadgesList", error);
      throw new APIError(error.message, error.statusCode);
    }
  }

  async permissionDropdown(searchQuery: any) {
    try {
      let result: any = await Attribute.findAll({
        where: searchQuery,
        attributes: ["id", "name"],
        include: {
          model: Permission,
          as: "permissions",
          required: false,
          attributes: ["id", "name"],
        },
      });

      return result;
    } catch (error) {
      console.error("BadgesService getBadgesList", error);
      throw new APIError(error.message, error.statusCode);
    }
  }
}

export default new RoleService();