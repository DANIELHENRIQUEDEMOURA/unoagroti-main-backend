import express, { Request, Response } from "express";
import { Transaction } from "sequelize/types";
import { PermissaoGrupoUsuarioEnum } from "@tagri/enum/permissao-enum";
import permissaoService from "@tagri/service/permissao-service";
import routeBuilder from "@helper/route-builder";
import HttpException from "@type/http-exception";
import securityHelper from "@helper/security-helper";

const router = express.Router();
const model = require("@tagri/model");
const { paginate } = require("@helper/pagination-painel");

routeBuilder.get(
	router,
	process.env.BASE_URL + "/api/v1/rest/grupo-usuario",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(
			PermissaoGrupoUsuarioEnum.VISUALIZAR,
		),
	],
	async function (req: Request, resp: Response) {
		const {
			page = 0,
			pageSize = 5,
			orderBy = "createdAt",
			orderDirection = "asc",
			filters = "{}",
		} = req.query;

		const filtersDefinition = [
			{
				key: "id",
				type: "equal",
				attribute: "id",
			},
			{
				key: "descricao",
				type: "like",
				attribute: "descricao",
			},
		];

		let data = null;

		if (!req.headers.is_paginated) {
			data = await model.GrupoUsuario.findAll({
				order: [["id", "asc"]],
			});
		} else {
			data = await paginate({
				model: model.GrupoUsuario,
				filtersDefinition,
				page,
				pageSize,
				orderBy,
				orderDirection,
				filters,
			});
		}

		return resp.status(200).json(data);
	},
);

routeBuilder.get(
	router,
	process.env.BASE_URL + "/api/v1/rest/grupo-usuario/:id",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(
			PermissaoGrupoUsuarioEnum.VISUALIZAR,
		),
	],
	async function (req: Request, resp: Response) {
		const id = req.params.id;

		const item = await model.GrupoUsuario.findByPk(id, {
			include: ["permissoes"],
		});

		if (!item) {
			throw new HttpException(404, "Grupo de usuário não encontrado");
		}

		return resp.status(200).send(item);
	},
);

routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rest/grupo-usuario",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoGrupoUsuarioEnum.CRIAR),
	],
	async function (req: Request, resp: Response) {
		let grupoUsuario = await model.GrupoUsuario.create(req.body);

		if (req.body.permissoes) {
			grupoUsuario.setPermissoes(req.body.permissoes);
		}

		await grupoUsuario.save();

		return resp.status(200).send({ success: true, id: grupoUsuario.id });
	},
);

routeBuilder.put(
	router,
	process.env.BASE_URL + "/api/v1/rest/grupo-usuario/:id",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoGrupoUsuarioEnum.CRIAR),
	],
	async function (req: Request, resp: Response) {
		const id = req.params.id;
		const grupoUsuario = await model.GrupoUsuario.findByPk(id);

		if (!grupoUsuario) {
			throw new HttpException(404, "Grupo de usuário não encontrado");
		}

		await model.sequelize.transaction(async (transaction: Transaction) => {
			if (req.body.permissoes) {
				await grupoUsuario.setPermissoes(req.body.permissoes);
			}

			await grupoUsuario.update(req.body);
			return resp.status(200).send({ success: true });
		});
	},
);

routeBuilder.delete(
	router,
	process.env.BASE_URL + "/api/v1/rest/grupo-usuario/:id",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoGrupoUsuarioEnum.EXCLUIR),
	],
	async function (req: Request, resp: Response) {
		const id = req.params.id;
		const item = await model.GrupoUsuario.findByPk(id, {
			include: ["usuarios", "permissoes"],
		});

		if (!item) {
			throw new HttpException(404, "Grupo de usuário não encontrado");
		}

		if (item.usuarios.length > 0) {
			throw new Error(
				"Não é possível excluir um grupo de usuário que possui usuários vinculados",
			);
		}

		await item.setPermissoes([]);
		await item.destroy();

		return resp.status(200).send({ success: true });
	},
);

module.exports = router;
