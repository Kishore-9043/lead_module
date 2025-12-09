import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/sequelize";


export interface LeadTypeAttributes {
    id: string;
    name: string; 
    type?: string;
    gpo_idn_tag?: string;
    category?: string[];
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;
    is_active?: boolean;
}

export interface LeadTypeCreationAttributes
    extends Optional<LeadTypeAttributes, "id" | "category" | "deleted_by" | "deleted_at" | "is_deleted" | "is_active"> {}


export class LeadType
    extends Model<LeadTypeAttributes, LeadTypeCreationAttributes>
    implements LeadTypeAttributes
{
    id!: string;
    name!: string;
    type?: string;
    gpo_idn_tag?: string;
    category?: string[];
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;
    is_active?: boolean;
    uuid: string;
}

// Initialize the model
LeadType.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        name: {
            type: DataTypes.STRING(100),
            allowNull: false,
            unique: true,
        },
        type: {
            type: DataTypes.STRING(50),
            allowNull: true, 
        },
        gpo_idn_tag: {
            type: DataTypes.STRING(50),
            allowNull: true, 
        },
        category: {
            type: DataTypes.JSON, 
            allowNull: true,
        },
        deleted_by: {
            type: DataTypes.STRING(50),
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
        is_active: {
            type: DataTypes.BOOLEAN,
            allowNull: false,
            defaultValue: true,
        },
    },
    {
        sequelize,
        tableName: "lead_types",
        timestamps: false, 
    }
);

export default LeadType;
