"use strict";

module.exports = {
	async up(queryInterface, Sequelize) {
		const table = {
			tableName: "grupo_usuario",
			schema: "tagri",
		};

		await queryInterface.bulkInsert(table, [
			{
				id: 1,
				descricao: "Administrador",
				createdAt: new Date(),
				updatedAt: new Date(),
			},
		]);

		await queryInterface.bulkInsert(table, [
			{
				id: 2,
				descricao: "Usuario padrao",
				createdAt: new Date(),
				updatedAt: new Date(),
			},
		]);
	},

	async down(queryInterface, Sequelize) {
		const table = {
			tableName: "grupo_usuario",
			schema: "tagri",
		};

		await queryInterface.bulkDelete(
			table,
			{
				id: {
					[Sequelize.Op.in]: [1, 2],
				},
			},
			{},
		);
	},
};
