'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('leads', {
      id: {
        type: Sequelize.UUID,
        defaultValue: Sequelize.UUIDV4,
        primaryKey: true,
      },
      accountTypeId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: "lead_types", key: "id" },
        onDelete: "SET NULL",
      },
      account_type_categories: { type: Sequelize.STRING(200), allowNull: true },
      website: { type: Sequelize.STRING(200), allowNull: true },
      phone: { type: Sequelize.STRING(20), allowNull: true },
      address: { type: Sequelize.STRING(255), allowNull: true },
      city: { type: Sequelize.STRING(100), allowNull: true },
      country: { type: Sequelize.STRING(100), allowNull: true },

      primary_contact_name: { type: Sequelize.STRING(100), allowNull: true },
      primary_contact_title: { type: Sequelize.STRING(100), allowNull: true },
      primary_contact_email: { type: Sequelize.STRING(150), allowNull: true },
      primary_contact_phone: { type: Sequelize.STRING(20), allowNull: true },
      gpo_idn_tag: { type: Sequelize.STRING(150), allowNull: true },
      notes: { type: Sequelize.TEXT, allowNull: true },
      lead_source: { type: Sequelize.STRING(100), allowNull: true },
      territory: { type: Sequelize.STRING(100), allowNull: true },
      potential_value: { type: Sequelize.FLOAT, allowNull: true },
      is_active: { type: Sequelize.BOOLEAN, defaultValue: true },
      designation: { type: Sequelize.STRING(150), allowNull: true },
      alternate_phone: { type: Sequelize.STRING(20), allowNull: true },
      industry: { type: Sequelize.STRING(150), allowNull: true },
      product_interest: { type: Sequelize.STRING(255), allowNull: true },
      region: { type: Sequelize.STRING(100), allowNull: true },
      zipcode: { type: Sequelize.STRING(20), allowNull: true },
      lead_stage: { type: Sequelize.STRING(100), allowNull: true },
      next_follow_up: { type: Sequelize.DATE, allowNull: true },
      lead_status: { type: Sequelize.STRING(100), allowNull: true },
      assigneeTo: { type: Sequelize.UUID, allowNull: true },
      userId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: { model: "users", key: "id" },
        onDelete: "SET NULL",
      },
      status: { type: Sequelize.STRING(50), allowNull: true },

      created_by: { type: Sequelize.UUID, allowNull: true },
      created_at: { type: Sequelize.DATE, defaultValue: Sequelize.NOW },
      updated_by: { type: Sequelize.UUID, allowNull: true },
      updated_at: { type: Sequelize.DATE, allowNull: true },
      deleted_by: { type: Sequelize.UUID, allowNull: true },
      deleted_at: { type: Sequelize.DATE, allowNull: true },
      is_deleted: { type: Sequelize.BOOLEAN, defaultValue: false },

      // Additional fields
      record_id: { type: Sequelize.STRING, allowNull: true },
      account_owner_id: { type: Sequelize.STRING, allowNull: true },
      account_name: { type: Sequelize.STRING, allowNull: true },
      parent_account_id: { type: Sequelize.STRING, allowNull: true },
      account_type: { type: Sequelize.STRING, allowNull: true },

      billing_street: { type: Sequelize.STRING, allowNull: true },
      shipping_street: { type: Sequelize.STRING, allowNull: true },
      billing_city: { type: Sequelize.STRING, allowNull: true },
      shipping_city: { type: Sequelize.STRING, allowNull: true },
      billing_state: { type: Sequelize.STRING, allowNull: true },
      shipping_state: { type: Sequelize.STRING, allowNull: true },
      billing_code: { type: Sequelize.STRING, allowNull: true },
      shipping_code: { type: Sequelize.STRING, allowNull: true },
      billing_country: { type: Sequelize.STRING, allowNull: true },
      shipping_country: { type: Sequelize.STRING, allowNull: true },

      territories: { type: Sequelize.STRING, allowNull: true },
      ship_to_address: { type: Sequelize.STRING, allowNull: true },
      email: { type: Sequelize.STRING, allowNull: true },

      dea_lic_num: { type: Sequelize.STRING, allowNull: true },
      dea_expiration: { type: Sequelize.DATE, allowNull: true },
      pharmacy_expiration: { type: Sequelize.DATE, allowNull: true },
      pharmacy_lic_num: { type: Sequelize.STRING, allowNull: true },

      ship_to_city: { type: Sequelize.STRING, allowNull: true },
      ship_to_postal_code: { type: Sequelize.STRING, allowNull: true },

      idn_parent: { type: Sequelize.STRING, allowNull: true },
      price_list: { type: Sequelize.STRING, allowNull: true },

      shipped_to_state: { type: Sequelize.STRING, allowNull: true },
      billed_to_state: { type: Sequelize.STRING, allowNull: true },

      net_payment_terms: { type: Sequelize.STRING, allowNull: true },
      group_purchasing_organization: { type: Sequelize.STRING, allowNull: true },
      onboarding_date: { type: Sequelize.DATE, allowNull: true },

      primary_specialty: { type: Sequelize.STRING, allowNull: true },
      medical_license_number: { type: Sequelize.STRING, allowNull: true },
      medical_license_expiration_date: { type: Sequelize.DATE, allowNull: true },

      npi_expiration: { type: Sequelize.DATE, allowNull: true },
      npi_lic_num: { type: Sequelize.STRING, allowNull: true },

      billing_attention: { type: Sequelize.STRING, allowNull: true },
      shipping_attention: { type: Sequelize.STRING, allowNull: true },

      cencora_id: { type: Sequelize.STRING, allowNull: true },
      besse_acc_id: { type: Sequelize.STRING, allowNull: true },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('leads');
  }
};
