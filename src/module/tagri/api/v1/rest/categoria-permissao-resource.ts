import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import { PermissaoGrupoUsuarioEnum } from "@tagri/enum/permissao-enum";
import permissaoService from "@tagri/service/permissao-service";
import express, { Request, Response } from "express";

const router = express.Router();
const model = require("@tagri/model");

routeBuilder.get(
	router,
	process.env.BASE_URL + "/api/v1/rest/categoria-permissao",
	[
		securityHelper.verifyJWT,
		permissaoService.validarPermissoes(
			PermissaoGrupoUsuarioEnum.VISUALIZAR,
		),
	],
	async function (req: Request, resp: Response) {
		const data = await model.CategoriaPermissao.findAll({
			include: ["permissoes"],
			order: [
				["ordem", "asc"],
				["permissoes", "id", "asc"],
			],
		});

		return resp.status(200).send(data);
	},
);

module.exports = router;
