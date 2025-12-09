import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/sequelize";
import LeadType from "./leadType";

export interface LeadsAttributes {
    id: string;
    lead_name: string; // ONLY required
    leadTypeId?: string | null;
    lead_type?: string | null;
    lead_type_categories?: string | null;
    website?: string | null;
    phone?: string | null;
    address?: string | null;
    city?: string | null;
    country?: string | null; 
    primary_contact_name?: string | null;
    primary_contact_title?: string | null;
    primary_contact_email?: string | null;
    primary_contact_phone?: string | null;
    gpo_idn_tag?: string | null;
    notes?: string | null;
    lead_source?: string | null;
    territory?: string | null;
    potential_value?: number | null;
    is_active?: boolean;
    designation?: string | null;
    alternate_phone?: string | null;
    industry?: string | null;
    product_interest?: string | null;
    region?: string | null;
    zipcode?: string | null;
    lead_stage?: string | null;
    next_follow_up?: Date | null;
    lead_status?: string | null;
    assigneeTo?: string | null;
    userId?: string | null;
    status?: string | null;
    created_by?: string | null;
    created_at?: Date;
    updated_by?: string | null;
    updated_at?: Date | null;
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;
}

export interface LeadsCreationAttributes
    extends Optional<
        LeadsAttributes,
        | "id"
        | "leadTypeId"
        | "lead_type"
        | "lead_type_categories"
        | "website"
        | "phone"
        | "address"
        | "city"
        | "country"
        | "primary_contact_name"
        | "primary_contact_title"
        | "primary_contact_email"
        | "primary_contact_phone"
        | "gpo_idn_tag"
        | "notes"
        | "lead_source"
        | "territory"
        | "potential_value"
        | "designation"
        | "alternate_phone"
        | "industry"
        | "product_interest"
        | "region"
        | "zipcode"
        | "lead_stage"
        | "next_follow_up"
        | "lead_status"
        | "assigneeTo"
        | "userId"
        | "status"
        | "created_by"
        | "created_at"
        | "updated_by"
        | "updated_at"
        | "deleted_by"
        | "deleted_at"
        | "is_deleted"
        | "is_active"
    > {}

export class Leads
    extends Model<LeadsAttributes, LeadsCreationAttributes>
    implements LeadsAttributes
{
    id!: string;
    lead_name!: string;
    leadTypeId?: string | null;
    website?: string | null;
    phone?: string | null;
    lead_type?: string | null;
    lead_type_categories?: string | null;
    address?: string | null;
    city?: string | null;
    country?: string | null;
    primary_contact_name?: string | null;
    primary_contact_title?: string | null;
    primary_contact_email?: string | null;
    primary_contact_phone?: string | null;
    gpo_idn_tag?: string | null;
    notes?: string | null;
    lead_source?: string | null;
    territory?: string | null;
    potential_value?: number | null;
    is_active?: boolean;
    designation?: string | null;
    alternate_phone?: string | null;
    industry?: string | null;
    product_interest?: string | null;
    region?: string | null;
    zipcode?: string | null;
    lead_stage?: string | null;
    next_follow_up?: Date | null;
    lead_status?: string | null;
    assigneeTo?: string | null;
    userId?: string | null;
    status?: string | null;
    created_by?: string | null;
    created_at?: Date;
    updated_by?: string | null;
    updated_at?: Date | null;
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;
}

Leads.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        lead_name: { 
            type: DataTypes.STRING(150), 
            allowNull: false 
        },
        leadTypeId: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: "lead_types",
                key: "id",
            },
            onDelete: "SET NULL",
        },
        lead_type: { type: DataTypes.STRING(200), allowNull: true },
        lead_type_categories: { type: DataTypes.STRING(200), allowNull: true },
        website: { type: DataTypes.STRING(200), allowNull: true },
        phone: { type: DataTypes.STRING(20), allowNull: true },
        address: { type: DataTypes.STRING(255), allowNull: true },
        city: { type: DataTypes.STRING(100), allowNull: true },
        country: { type: DataTypes.STRING(100), allowNull: true },
        primary_contact_name: { type: DataTypes.STRING(100), allowNull: true },
        primary_contact_title: { type: DataTypes.STRING(100), allowNull: true },
        primary_contact_email: { type: DataTypes.STRING(150), allowNull: true },
        primary_contact_phone: { type: DataTypes.STRING(20), allowNull: true },
        gpo_idn_tag: { type: DataTypes.STRING(150), allowNull: true },
        notes: { type: DataTypes.TEXT, allowNull: true },
        lead_source: { type: DataTypes.STRING(100), allowNull: true },
        territory: { type: DataTypes.STRING(100), allowNull: true },
        potential_value: { type: DataTypes.FLOAT, allowNull: true },
        is_active: { type: DataTypes.BOOLEAN, defaultValue: true, allowNull: true },
        designation: { type: DataTypes.STRING(150), allowNull: true },
        alternate_phone: { type: DataTypes.STRING(20), allowNull: true },
        industry: { type: DataTypes.STRING(150), allowNull: true },
        product_interest: { type: DataTypes.STRING(255), allowNull: true },
        region: { type: DataTypes.STRING(100), allowNull: true },
        zipcode: { type: DataTypes.STRING(20), allowNull: true },
        lead_stage: { type: DataTypes.STRING(100), allowNull: true },
        next_follow_up: { type: DataTypes.DATE, allowNull: true },
        lead_status: { type: DataTypes.STRING(100), allowNull: true },
        assigneeTo: { type: DataTypes.UUID, allowNull: true },
        userId: {
            type: DataTypes.UUID,
            allowNull: true,
            references: {
                model: "users",
                key: "id",
            },
            onDelete: "SET NULL",
        },
        status: { type: DataTypes.STRING(50), allowNull: true },
        created_by: { type: DataTypes.UUID, allowNull: true },
        created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
        updated_by: { type: DataTypes.UUID, allowNull: true },
        updated_at: { type: DataTypes.DATE, allowNull: true },
        deleted_by: { type: DataTypes.UUID, allowNull: true },
        deleted_at: { type: DataTypes.DATE, allowNull: true },
        is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false, allowNull: true },
    },
    {
        tableName: "leads",
        sequelize,
        timestamps: false,
    }
);

// ASSOCIATIONS
Leads.belongsTo(LeadType, { foreignKey: "leadTypeId", as: "leadType" });
LeadType.hasMany(Leads, { foreignKey: "leadTypeId", as: "leads" });

export default Leads;
