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

      leadTypeId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'lead_types',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },

      lead_type: {
        type: Sequelize.STRING(200),
        allowNull: true,
      },

      lead_type_categories: {
        type: Sequelize.STRING(200),
        allowNull: true,
      },

      website: {
        type: Sequelize.STRING(200),
        allowNull: true,
      },

      phone: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },

      address: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      city: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      country: {
        type: Sequelize.STRING(100),
        allowNull: true,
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
        allowNull: true,
        defaultValue: true,
      },

      designation: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      alternate_phone: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },

      industry: {
        type: Sequelize.STRING(150),
        allowNull: true,
      },

      product_interest: {
        type: Sequelize.STRING(255),
        allowNull: true,
      },

      region: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      zipcode: {
        type: Sequelize.STRING(20),
        allowNull: true,
      },

      lead_stage: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      next_follow_up: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      lead_status: {
        type: Sequelize.STRING(100),
        allowNull: true,
      },

      assigneeTo: {
        type: Sequelize.UUID,
        allowNull: true,
      },

      userId: {
        type: Sequelize.UUID,
        allowNull: true,
        references: {
          model: 'users',
          key: 'id',
        },
        onDelete: 'SET NULL',
      },

      status: {
        type: Sequelize.STRING(50),
        allowNull: true,
      },

      created_by: {
        type: Sequelize.UUID,
        allowNull: true,
      },

      created_at: {
        type: Sequelize.DATE,
        allowNull: false,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP'),
      },

      updated_by: {
        type: Sequelize.UUID,
        allowNull: true,
      },

      updated_at: {
        type: Sequelize.DATE,
        allowNull: true,
        defaultValue: Sequelize.literal('CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP'),
      },

      deleted_by: {
        type: Sequelize.UUID,
        allowNull: true,
      },

      deleted_at: {
        type: Sequelize.DATE,
        allowNull: true,
      },

      is_deleted: {
        type: Sequelize.BOOLEAN,
        allowNull: true,
        defaultValue: false,
      },
    });
  },

  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable('leads');
  },
};
