"use strict";
const bcrypt = require("bcrypt");

module.exports = {
	async up(queryInterface, Sequelize) {
		const tableUsuario = {
			tableName: "usuario",
			schema: "tagri",
		};

		const tableGrupoUsuarioPermissao = {
			tableName: "grupo_usuario_permissao",
			schema: "tagri",
		};

		await queryInterface.bulkInsert(tableUsuario, [
			{
				id: 1,
				nome: "Administrador",
				email: "admin@dimo.com.br",
				senha: bcrypt.hashSync("7wn2Wi4FHSSmhz8PkOAN", 10),
				id_grupo_usuario: 1,
				createdAt: new Date(),
				updatedAt: new Date(),
			},
		]);

		for (let i = 1; i <= 6; i++) {
			await queryInterface.bulkInsert(tableGrupoUsuarioPermissao, [
				{
					id_grupo_usuario: 1,
					id_permissao: i,
					createdAt: new Date(),
					updatedAt: new Date(),
				},
			]);
		}
	},

	async down(queryInterface, Sequelize) {
		const table = {
			tableName: "usuario",
			schema: "tagri",
		};

		await queryInterface.bulkDelete(
			table,
			{
				id: {
					[Sequelize.Op.in]: [1],
				},
			},
			{},
		);
	},
};
