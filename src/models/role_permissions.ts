import { Model, DataTypes, Optional, Sequelize } from 'sequelize';

export interface RolePermissionAttributes {
  id: string;
  role_id: string;
  permission_id: string;
}

export interface RolePermissionCreationAttributes extends Optional<RolePermissionAttributes, 'id'> {}

export class RolePermission extends Model<RolePermissionAttributes, RolePermissionCreationAttributes>
  implements RolePermissionAttributes {
  public id!: string;
  public role_id!: string;
  public permission_id!: string;

  public static initModel(sequelize: Sequelize) {
    RolePermission.init(
      {
        id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true },
        role_id: { type: DataTypes.UUID, allowNull: false, references: { model: 'roles', key: 'id' } },
        permission_id: { type: DataTypes.UUID, allowNull: false, references: { model: 'permissions', key: 'id' } },
      },
      {
        sequelize,
        tableName: 'role_permissions',
        timestamps: false,
      }
    );

    return RolePermission;
  }

  public static associate(models: any) {
    const { Role, Permission } = models || {};
    if (!Role || !Permission) return;

    RolePermission.belongsTo(Role, { foreignKey: 'role_id', as: 'role' });
    RolePermission.belongsTo(Permission, { foreignKey: 'permission_id', as: 'permissions' });
  }
}
