import { Model, DataTypes, Optional, Sequelize } from 'sequelize';
import { Role } from './role';

interface PermissionAttributes {
  id: string;
  name: string;
  attribute_id: string;
}

type PermissionCreationAttributes = Optional<PermissionAttributes, 'id'>;

export class Permission extends Model<PermissionAttributes, PermissionCreationAttributes> implements PermissionAttributes {
  public id!: string;
  public name!: string;
  public attribute_id!: string;

  public static initModel(sequelize: Sequelize) {
    Permission.init(
      {
        id: { type: DataTypes.UUID, defaultValue: DataTypes.UUIDV4, primaryKey: true, allowNull: false },
        name: { type: DataTypes.STRING(100), allowNull: false },
        attribute_id: { type: DataTypes.UUID, allowNull: false, references: { model: 'attributes', key: 'id' } },
      },
      {
        sequelize,
        tableName: 'permissions',
        timestamps: false,
      }
    );

    return Permission;
  }

  public static associate(models: any) {
    if (models.Role) {
      Permission.belongsToMany(models.Role, {
        through: 'role_permissions',
        as: 'roles',
        foreignKey: 'permission_id',
        otherKey: 'role_id',
        timestamps: false,
      });
    }

     if (models.Attribute) {
      Permission.belongsTo(models.Attribute, {
         as: 'attibutes',
        foreignKey: 'attribute_id'
      });
    }

     if (models.attribute) {
      Permission.belongsTo(models.attribute, {
        as: 'permissions',
        foreignKey: 'permission_id'
      });
    }
  }
}
