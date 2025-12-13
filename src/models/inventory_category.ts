import { Model, DataTypes, Sequelize, Optional } from 'sequelize';

export interface InventoryCategoryAttributes {
  id: string;
  inventory_id: string;
  lead_type: string;
  base_price: string;
  special_price: string;
  difference: string;
  created_by?: string | null;
  created_at?: Date | null;
  updated_by?: string | null;
  updated_at?: Date | null;
  deleted_by?: string | null;
  deleted_at?: Date | null;
  is_deleted: boolean;
}

export type InventoryCategoryCreationAttributes = Optional<
  InventoryCategoryAttributes,
  | 'id'
  | 'created_by'
  | 'created_at'
  | 'updated_by'
  | 'updated_at'
  | 'deleted_by'
  | 'deleted_at'
  | 'is_deleted'
>;

export class InventoryCategory
  extends Model<InventoryCategoryAttributes, InventoryCategoryCreationAttributes>
  implements InventoryCategoryAttributes
{
  public id!: string;
  public inventory_id!: string;
  public lead_type!: string;
  public base_price!: string;
  public special_price!: string;
  public difference!: string;
  public created_by?: string | null;
  public created_at?: Date | null;
  public updated_by?: string | null;
  public updated_at?: Date | null;
  public deleted_by?: string | null;
  public deleted_at?: Date | null;
  public is_deleted!: boolean;

  public static initModel(sequelize: Sequelize) {
    InventoryCategory.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false,
          field: 'id',
        },
        inventory_id: {
          type: DataTypes.UUID,
          allowNull: false,
          field: 'inventory_id', // DB column
          references: { model: 'inventory', key: 'id' },
        },
        lead_type: {
          type: DataTypes.STRING(100),
          allowNull: true,
          field: 'lead_type',
        },
        base_price: {
          type: DataTypes.STRING(255),
          allowNull: true,
          field: 'base_price',
        },
        special_price: {
          type: DataTypes.STRING(255),
          allowNull: true,
          field: 'special_price',
        },
        difference: {
          type: DataTypes.STRING(255),
          allowNull: true,
          field: 'difference',
        },
        created_by: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'created_by',
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'created_at',
        },
        updated_by: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'updated_by',
        },
        updated_at: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'updated_at',
        },
        deleted_by: {
          type: DataTypes.STRING,
          allowNull: true,
          field: 'deleted_by',
        },
        deleted_at: {
          type: DataTypes.DATE,
          allowNull: true,
          field: 'deleted_at',
        },
        is_deleted: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
          field: 'is_deleted',
        },
      },
      {
        sequelize,
        tableName: 'inventory_category',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        paranoid: false,
      }
    );

    return InventoryCategory;
  }

  public static associate(models: any) {
    const { Inventory } = models || {};
    if (!Inventory) return;

    InventoryCategory.belongsTo(Inventory, {
      foreignKey: 'inventory_id',
      as: 'inventory',
    });
  }
}
