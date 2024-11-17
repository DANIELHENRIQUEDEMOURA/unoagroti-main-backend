'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {

  table: {
    schema: "tagri",
    tableName: "produtos",
  },

  getTableData(Sequelize) {
    return {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      marcacomercial: {
        type: Sequelize.STRING
      },
      imagem: {
        type: Sequelize.STRING
      },
      classificaoambiental: {
        type: Sequelize.STRING
      },
      ingredienteativo: {
        type: Sequelize.STRING
      },
      dose: {
        type: Sequelize.STRING
      },
      classe: {
        type: Sequelize.STRING
      },
      tipo: {
        type: Sequelize.ENUM('agrobiologico', 'biologico', 'quimico')
      },
      id_praga: {
        type: Sequelize.INTEGER,
        references: {
          model: 'pragas',
          key: 'id'
        }
      },
      id_doenca: {
        type: Sequelize.INTEGER,
        references: {
          model: 'doencas',
          key: 'id'
        }
      },
      createdAt: {
        allowNull: false,
        type: Sequelize.DATE
      },
      updatedAt: {
        allowNull: false,
        type: Sequelize.DATE
      }
    }
  },

  async up(queryInterface, Sequelize) {
    await queryInterface.createTable(
        this.table,
        this.getTableData(Sequelize),
    );
  },
  async down(queryInterface, Sequelize) {
    await queryInterface.dropTable(this.table);
  }
};