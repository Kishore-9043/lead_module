import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/sequelize";


export interface LeadStageMappingAttributes {
    id: string;
    role_id: string;
    account_type: string;
    stage_of_lead: string[];
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;
    is_active?: boolean;
}

export interface LeadStageMappingCreationAttributes
    extends Optional<
        LeadStageMappingAttributes,
        "id" | "deleted_by" | "deleted_at" | "is_deleted" | "is_active"
    > { }

export class LeadStageMapping
    extends Model<
        LeadStageMappingAttributes,
        LeadStageMappingCreationAttributes
    >
    implements LeadStageMappingAttributes {
    id!: string;
    role_id!: string;
    account_type!: string;
    stage_of_lead!: string[];
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;
    is_active?: boolean;
}

LeadStageMapping.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        role_id: {
            type: DataTypes.UUID,
            allowNull: true,
        },
        account_type: {
            type: DataTypes.STRING(50),
            allowNull: true,
        },
        stage_of_lead: {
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
        tableName: "lead_stage_mappings",
        timestamps: false,
        indexes: [
            {
                unique: true,
                fields: ["role_id", "account_type"],
            },
        ],
    }
);

export default LeadStageMapping;
