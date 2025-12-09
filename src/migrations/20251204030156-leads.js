'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up(queryInterface, Sequelize) {
    await queryInterface.createTable('leads', {
      id: {
        type: Sequelize.UUID,
        allowNull: false,
        primaryKey: true,
        defaultValue: Sequelize.UUIDV4,
      },

      lead_name: {
        type: Sequelize.STRING(150),
        allowNull: false,
      },

      lead_type: {
        type: Sequelize.ENUM('Hospital', 'Clinic', 'Pharmacy', 'Retina'),
        allowNull: false,
      },

      website: {
        type: Sequelize.STRING(200),
        allowNull: true,
      },

      phone: {
        type: Sequelize.STRING(20),
        allowNull: false,
      },

      address: {
        type: Sequelize.STRING(255),
        allowNull: false,
      },

      city: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      state: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      country: {
        type: Sequelize.STRING(100),
        allowNull: false,
      },

      primary_contact_name: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      primary_contact_title: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      primary_contact_email: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      primary_contact_phone: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },

      gpo_idn_tag: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      notes: {
        type: Sequelize.TEXT,
        allowNull: true,
      },

      lead_source: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      territory: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      potential_value: {
        type: Sequelize.FLOAT,
        allowNull: true,
      },

      is_active: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: true,
      },

      is_deleted: {
        type: Sequelize.BOOLEAN,
        allowNull: false,
        defaultValue: false,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.literal(
          'CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'
        ),
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('leads');
  },
};
