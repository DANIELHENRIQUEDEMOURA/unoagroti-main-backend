import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import { PermissaoUsuarioEnum } from "@tagri/enum/permissao-enum";
import permissaoService from "@tagri/service/permissao-service";
import HttpException from "@type/http-exception";
import express, { Request, Response } from "express";
import { Transaction } from "sequelize/types";
const bcrypt = require("bcrypt");

const router = express.Router();
const model = require("@tagri/model");
const { paginate } = require("@helper/pagination-painel");

routeBuilder.get(
	router,
	process.env.BASE_URL + "/api/v1/rest/usuario",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoUsuarioEnum.VISUALIZAR),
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
				key: "nome",
				type: "like",
				attribute: "nome",
			},
			{
				key: "email",
				type: "like",
				attribute: "email",
			},
		];

		let data = null;

		if (!req.headers.is_paginated) {
			data = await model.Usuario.findAll({
				order: [["id", "asc"]],
			});
		} else {
			data = await paginate({
				model: model.Usuario,
				attributes: ["id", "nome", "email", "id_grupo_usuario"],
				filtersDefinition,
				page,
				pageSize,
				orderBy,
				orderDirection,
				filters,
			});
		}

		return resp.json(data);
	},
);

routeBuilder.get(
	router,
	process.env.BASE_URL + "/api/v1/rest/usuario/:id",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoUsuarioEnum.VISUALIZAR),
	],
	async function (req: Request, resp: Response) {
		const id = req.params.id;

		const item = await model.Usuario.findByPk(id, {
			attributes: ["id", "nome", "email", "id_grupo_usuario"],
		});

		if (!item) {
			throw new HttpException(404, "Usuário não encontrado");
		}

		return resp.status(200).send(item);
	},
);

routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rest/usuario",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoUsuarioEnum.CRIAR),
	],
	async function (req: Request, resp: Response) {
		let item = await model.Usuario.create({
			...req.body,
			senha: bcrypt.hashSync(req.body.senha, 10),
		});

		if (req.body.permissoes) {
			item.setPermissoes(req.body.permissoes);
		}

		await item.save();

		return resp.status(200).send({ success: true, id: item.id });
	},
);

routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rest/usuario-from-login",
	[],
	async function (req: Request, resp: Response) {
		let item = await model.Usuario.create({
			...req.body,
			senha: bcrypt.hashSync(req.body.senha, 10),
		});

		if (req.body.permissoes) {
			item.setPermissoes(req.body.permissoes);
		}

		await item.save();

		return resp.status(200).send({ success: true, id: item.id });
	},
);

routeBuilder.put(
	router,
	process.env.BASE_URL + "/api/v1/rest/usuario/:id",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoUsuarioEnum.CRIAR),
	],
	async function (req: Request, resp: Response) {
		const id = req.params.id;
		const item = await model.Usuario.findByPk(id);

		if (!item) {
			throw new HttpException(404, "Usuário não encontrado");
		}

		await model.sequelize.transaction(async (transaction: Transaction) => {
			req.body.senha = req.body.senha
				? bcrypt.hashSync(req.body.senha, 10)
				: undefined;
			await item.update(req.body);
			return resp.status(200).send({ success: true });
		});
	},
);

routeBuilder.delete(
	router,
	process.env.BASE_URL + "/api/v1/rest/usuario/:id",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(PermissaoUsuarioEnum.EXCLUIR),
	],
	async function (req: Request, resp: Response) {
		const id = req.params.id;

		const item = await model.Usuario.findByPk(id);

		if (!item) {
			throw new HttpException(404, "Usuário não encontrado");
		}

		await item.destroy();
		return resp.status(200).send({ success: true });
	},
);

module.exports = router;
