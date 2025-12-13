import { Model, DataTypes, Optional, Sequelize } from 'sequelize';
import { Inventory } from './inventory';

export interface ProductAttributes {
  id: string;
  name: string;
  category: string;
  description?: string | null;
  created_by?: string | null;
  created_at?: Date | null;
  updated_by?: string | null;
  updated_at?: Date | null;
  deleted_by?: string | null;
  deleted_at?: Date | null;
  is_deleted: boolean;
}

export type ProductCreationAttributes = Optional<
  ProductAttributes,
  | 'id' | 'description' | 'created_by' | 'created_at'
  | 'updated_by' | 'updated_at' | 'deleted_by' | 'deleted_at'
>;

export class Product extends Model<ProductAttributes, ProductCreationAttributes> implements ProductAttributes {
  public id!: string;
  public name!: string;
  public category!: string;
  public description?: string | null;
  public created_by?: string | null;
  public created_at?: Date | null;
  public updated_by?: string | null;
  public updated_at?: Date | null;
  public deleted_by?: string | null;
  public deleted_at?: Date | null;
  public is_deleted!: boolean;

  public static initModel(sequelize: Sequelize) {
    Product.init(
      {
        id: {
          type: DataTypes.UUID,
          defaultValue: DataTypes.UUIDV4,
          primaryKey: true,
          allowNull: false,
          field: 'id',
        },
        name: {
          type: DataTypes.STRING(100),
          allowNull: true,      
          unique: false,        
          field: 'name',
        },
        category: {
          type: DataTypes.STRING(100),
          allowNull: true,      
          unique: false,        
          field: 'category',
        },
        description: {
          type: DataTypes.STRING(255),
          allowNull: true,
          field: 'description',
        },
        created_by: { type: DataTypes.STRING, allowNull: true, field: 'created_by' },
        created_at: { type: DataTypes.DATE, allowNull: true, field: 'created_at' },
        updated_by: { type: DataTypes.STRING, allowNull: true, field: 'updated_by' },
        updated_at: { type: DataTypes.DATE, allowNull: true, field: 'updated_at' },
        deleted_by: { type: DataTypes.STRING, allowNull: true, field: 'deleted_by' },
        deleted_at: { type: DataTypes.DATE, allowNull: true, field: 'deleted_at' },
        is_deleted: { type: DataTypes.BOOLEAN, allowNull: false, defaultValue: false, field: 'is_deleted' },
      },
      {
        sequelize,
        tableName: 'products',
        timestamps: true,
        createdAt: 'created_at',
        updatedAt: 'updated_at',
        paranoid: false,
      }
    );
    return Product;
  }

  public static associate(models: any) {
    // Product.hasMany(models.Inventory, { foreignKey: 'product_id', as: 'inventories' });
    
  }
}
