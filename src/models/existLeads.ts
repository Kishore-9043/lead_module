import { Model, DataTypes, Optional } from "sequelize";
import { sequelize } from "../config/sequelize";
import LeadType from "./leadType";

export interface ExistLeadsAttributes {
    id: string;
    accountTypeId?: string | null;
    account_type_categories?: string | null;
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
    matchPercent?: string | null;
    discardReason?: string | null;
    created_by?: string | null;
    created_at?: Date;
    updated_by?: string | null;
    updated_at?: Date | null;
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;

    record_id?: string | null;
    account_owner_id?: string | null;
    account_name?: string | null;
    parent_account_id?: string | null;
    account_type?: string | null;
    phone?: string | null;
    website?: string | null;
    billing_street?: string | null;
    shipping_street?: string | null;
    billing_city?: string | null;
    shipping_city?: string | null;
    billing_state?: string | null;
    shipping_state?: string | null;
    billing_code?: string | null;
    shipping_code?: string | null;
    billing_country?: string | null;
    shipping_country?: string | null;
    territories?: string | null;
    ship_to_address?: string | null;
    email?: string | null;
    dea_lic_num?: string | null;
    dea_expiration?: Date | null;
    pharmacy_expiration?: Date | null;
    pharmacy_lic_num?: string | null;
    ship_to_city?: string | null;
    ship_to_postal_code?: string | null;
    idn_parent?: string | null;
    price_list?: string | null;
    shipped_to_state?: string | null;
    billed_to_state?: string | null;
    net_payment_terms?: string | null;
    group_purchasing_organization?: string | null;
    onboarding_date?: Date | null;
    primary_specialty?: string | null;
    medical_license_number?: string | null;
    medical_license_expiration_date?: Date | null;
    npi_expiration?: Date | null;
    npi_lic_num?: string | null;
    billing_attention?: string | null;
    shipping_attention?: string | null;
    cencora_id?: string | null;
    besse_acc_id?: string | null;
}

export interface ExistLeadsCreationAttributes
    extends Optional<
        ExistLeadsAttributes,
        | "id"
        | "accountTypeId"
        | "account_type_categories"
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
        | "matchPercent"
        | "discardReason"
        | "created_by"
        | "created_at"
        | "updated_by"
        | "updated_at"
        | "deleted_by"
        | "deleted_at"
        | "is_deleted"
        | "is_active"

        // NEW FIELDS OPTIONAL
        | "record_id"
        | "account_owner_id"
        | "account_name"
        | "parent_account_id"
        | "account_type"
        | "billing_street"
        | "shipping_street"
        | "billing_city"
        | "shipping_city"
        | "billing_state"
        | "shipping_state"
        | "billing_code"
        | "shipping_code"
        | "billing_country"
        | "shipping_country"
        | "territories"
        | "ship_to_address"
        | "email"
        | "dea_lic_num"
        | "dea_expiration"
        | "pharmacy_expiration"
        | "pharmacy_lic_num"
        | "ship_to_city"
        | "ship_to_postal_code"
        | "idn_parent"
        | "price_list"
        | "shipped_to_state"
        | "billed_to_state"
        | "net_payment_terms"
        | "group_purchasing_organization"
        | "onboarding_date"
        | "primary_specialty"
        | "medical_license_number"
        | "medical_license_expiration_date"
        | "npi_expiration"
        | "npi_lic_num"
        | "billing_attention"
        | "shipping_attention"
        | "cencora_id"
        | "besse_acc_id"
    > { }

export class ExistLeads
    extends Model<ExistLeadsAttributes, ExistLeadsCreationAttributes>
    implements ExistLeadsAttributes {
    id!: string;
    accountTypeId?: string | null;

    // Existing fields
    account_type_categories?: string | null;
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
    matchPercent?: string | null;
    discardReason?: string | null;
    created_by?: string | null;
    created_at?: Date;
    updated_by?: string | null;
    updated_at?: Date | null;
    deleted_by?: string | null;
    deleted_at?: Date | null;
    is_deleted?: boolean;


    // New fields from your Google Sheet
    record_id?: string | null;
    account_owner_id?: string | null;
    account_name?: string | null;
    parent_account_id?: string | null;
    account_type?: string | null;

    billing_street?: string | null;
    shipping_street?: string | null;
    billing_city?: string | null;
    shipping_city?: string | null;
    billing_state?: string | null;
    shipping_state?: string | null;
    billing_code?: string | null;
    shipping_code?: string | null;
    billing_country?: string | null;
    shipping_country?: string | null;

    territories?: string | null;
    ship_to_address?: string | null;

    email?: string | null;

    dea_lic_num?: string | null;
    dea_expiration?: Date | null;
    pharmacy_expiration?: Date | null;
    pharmacy_lic_num?: string | null;

    ship_to_city?: string | null;
    ship_to_postal_code?: string | null;

    idn_parent?: string | null;
    price_list?: string | null;

    shipped_to_state?: string | null;
    billed_to_state?: string | null;

    net_payment_terms?: string | null;
    group_purchasing_organization?: string | null;

    onboarding_date?: Date | null;


    primary_specialty?: string | null;
    medical_license_number?: string | null;
    medical_license_expiration_date?: Date | null;

    npi_expiration?: Date | null;
    npi_lic_num?: string | null;

    billing_attention?: string | null;
    shipping_attention?: string | null;

    cencora_id?: string | null;
    besse_acc_id?: string | null;
}


ExistLeads.init(
    {
        id: {
            type: DataTypes.UUID,
            defaultValue: DataTypes.UUIDV4,
            primaryKey: true,
        },
        accountTypeId: {
            type: DataTypes.UUID,
            allowNull: true,
            references: { model: "lead_types", key: "id" },
            onDelete: "SET NULL",
        },
        account_type_categories: { type: DataTypes.STRING(200), allowNull: true },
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
        is_active: { type: DataTypes.BOOLEAN, defaultValue: true },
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
            references: { model: "users", key: "id" },
            onDelete: "SET NULL",
        },
        status: { type: DataTypes.STRING(50), allowNull: true },
        discardReason: { type: DataTypes.STRING(50), allowNull: true },
        matchPercent: { type: DataTypes.STRING(50), allowNull: true },
        created_by: { type: DataTypes.UUID, allowNull: true },
        created_at: { type: DataTypes.DATE, defaultValue: DataTypes.NOW },
        updated_by: { type: DataTypes.UUID, allowNull: true },
        updated_at: { type: DataTypes.DATE, allowNull: true },
        deleted_by: { type: DataTypes.UUID, allowNull: true },
        deleted_at: { type: DataTypes.DATE, allowNull: true },
        is_deleted: { type: DataTypes.BOOLEAN, defaultValue: false },

        // ============================================================
        // 🔹 NEW FIELDS FROM YOUR COLUMN LIST
        // ============================================================
        record_id: { type: DataTypes.STRING, allowNull: true },
        account_owner_id: { type: DataTypes.STRING, allowNull: true },
        account_name: { type: DataTypes.STRING, allowNull: true },
        parent_account_id: { type: DataTypes.STRING, allowNull: true },
        account_type: { type: DataTypes.STRING, allowNull: true },

        billing_street: { type: DataTypes.STRING, allowNull: true },
        shipping_street: { type: DataTypes.STRING, allowNull: true },
        billing_city: { type: DataTypes.STRING, allowNull: true },
        shipping_city: { type: DataTypes.STRING, allowNull: true },
        billing_state: { type: DataTypes.STRING, allowNull: true },
        shipping_state: { type: DataTypes.STRING, allowNull: true },
        billing_code: { type: DataTypes.STRING, allowNull: true },
        shipping_code: { type: DataTypes.STRING, allowNull: true },
        billing_country: { type: DataTypes.STRING, allowNull: true },
        shipping_country: { type: DataTypes.STRING, allowNull: true },

        territories: { type: DataTypes.STRING, allowNull: true },
        ship_to_address: { type: DataTypes.STRING, allowNull: true },

        email: { type: DataTypes.STRING, allowNull: true },

        dea_lic_num: { type: DataTypes.STRING, allowNull: true },
        dea_expiration: { type: DataTypes.DATE, allowNull: true },
        pharmacy_expiration: { type: DataTypes.DATE, allowNull: true },
        pharmacy_lic_num: { type: DataTypes.STRING, allowNull: true },

        ship_to_city: { type: DataTypes.STRING, allowNull: true },
        ship_to_postal_code: { type: DataTypes.STRING, allowNull: true },

        idn_parent: { type: DataTypes.STRING, allowNull: true },
        price_list: { type: DataTypes.STRING, allowNull: true },

        shipped_to_state: { type: DataTypes.STRING, allowNull: true },
        billed_to_state: { type: DataTypes.STRING, allowNull: true },

        net_payment_terms: { type: DataTypes.STRING, allowNull: true },
        group_purchasing_organization: { type: DataTypes.STRING, allowNull: true },

        onboarding_date: { type: DataTypes.DATE, allowNull: true },


        primary_specialty: { type: DataTypes.STRING, allowNull: true },
        medical_license_number: { type: DataTypes.STRING, allowNull: true },
        medical_license_expiration_date: { type: DataTypes.DATE, allowNull: true },

        npi_expiration: { type: DataTypes.DATE, allowNull: true },
        npi_lic_num: { type: DataTypes.STRING, allowNull: true },

        billing_attention: { type: DataTypes.STRING, allowNull: true },
        shipping_attention: { type: DataTypes.STRING, allowNull: true },

        cencora_id: { type: DataTypes.STRING, allowNull: true },
        besse_acc_id: { type: DataTypes.STRING, allowNull: true },
    },
    {
        tableName: "Existleads",
        sequelize,
        timestamps: false,
    }
);

// ASSOCIATIONS
ExistLeads.belongsTo(LeadType, { foreignKey: "leadTypeId", as: "leadType" });
LeadType.hasMany(ExistLeads, { foreignKey: "leadTypeId", as: "Existleads" });

export default ExistLeads;
