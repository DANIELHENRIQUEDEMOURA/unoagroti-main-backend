'use strict';
/** @type {import('sequelize-cli').Migration} */
module.exports = {

  table: {
    schema: "tagri",
    tableName: "doencas",
  },

  getTableData(Sequelize) {
    return {
      id: {
        allowNull: false,
        autoIncrement: true,
        primaryKey: true,
        type: Sequelize.INTEGER
      },
      nome: {
        type: Sequelize.STRING
      },
      imagem: {
        type: Sequelize.STRING
      },
      classificacao: {
        type: Sequelize.STRING
      },
      descricao: {
        type: Sequelize.STRING
      },
      nomecientifico: {
        type: Sequelize.STRING
      },
      sintomas: {
        type: Sequelize.STRING
      },
      id_parte_cultura: {
        type: Sequelize.INTEGER,
        references: {
          model: 'parte_cultura',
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