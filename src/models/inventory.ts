import { Model, DataTypes, Optional, Sequelize } from 'sequelize';
import { Product } from './product';

export interface InventoryAttributes {
  id: string;
  product_id: string;
  batch_id: string;
  unit_price: string;
  product_category: string;
  quantity: string;
  price_type: string;
  stock_value: string;
  stock_status: string;
  notes: string;
  manufacture_date: Date | null;
  expiry_date: Date | null;
  created_by?: string | null;
  created_at?: Date | null;
  updated_by?: string | null;
  updated_at?: Date | null;
  deleted_by?: string | null;
  deleted_at?: Date | null;
  is_deleted: boolean;
}

export type InventoryCreationAttributes = Optional<
  InventoryAttributes,
  | 'id'
  | 'created_by'
  | 'created_at'
  | 'updated_by'
  | 'updated_at'
  | 'deleted_by'
  | 'deleted_at'
  | 'is_deleted'
>;

export class Inventory
  extends Model<InventoryAttributes, InventoryCreationAttributes>
  implements InventoryAttributes
{
  public id!: string;
  public product_id!: string;
  public batch_id!: string;
  public unit_price!: string;
  public product_category!: string;
  public quantity!: string;
  public price_type!: string;
  public stock_value!: string;
  public stock_status!: string;
  public notes!: string;
  public manufacture_date!: Date | null;
  public expiry_date!: Date | null;
  public created_by?: string | null;
  public created_at?: Date | null;
  public updated_by?: string | null;
  public updated_at?: Date | null;
  public deleted_by?: string | null;
  public deleted_at?: Date | null;
  public is_deleted!: boolean;

  public static initModel(sequelize: Sequelize) {
    Inventory.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
        },
        product_id: {
          type: DataTypes.UUID,
          allowNull: false,
          // references: { model: 'products', key: 'id' },
        },
        batch_id: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        unit_price: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        product_category: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        quantity: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        price_type: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        stock_value: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        stock_status: {
          type: DataTypes.STRING(100),
          allowNull: false,
        },
        notes: {
          type: DataTypes.STRING(255),
          allowNull: false,
        },
        manufacture_date: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        expiry_date: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        created_by: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        created_at: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        updated_by: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        updated_at: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        deleted_by: {
          type: DataTypes.STRING,
          allowNull: true,
        },
        deleted_at: {
          type: DataTypes.DATE,
          allowNull: true,
        },
        is_deleted: {
          type: DataTypes.BOOLEAN,
          allowNull: false,
          defaultValue: false,
        },
      },
      {
        sequelize,
        tableName: 'inventory',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        paranoid: false,
      }
    );

    return Inventory;
  }

  public static associate(models: any) {
    if (models.InventoryCategory) {
      Inventory.hasMany(models.InventoryCategory, {
        foreignKey: 'inventory_id',
        as: 'inventoryCategoryAttributes',
      });
    }

    // Inventory.belongsTo(Product, { foreignKey: 'product_id', as: 'product' });
  
  }
}
