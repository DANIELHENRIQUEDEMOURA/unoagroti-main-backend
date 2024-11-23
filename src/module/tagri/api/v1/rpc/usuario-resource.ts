import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import Usuario from "@tagri/model/type/usuario";
import otpService from "@tagri/service/otp-service";
import HttpException from "@type/http-exception";
import { Request, Response, Router } from "express";
const model = require("@tagri/model");
const bcrypt = require("bcrypt");
const QRCode = require("qrcode");

const router = Router();

routeBuilder.get(
	router,
	process.env.BASE_URL + "/api/v1/rpc/obter-proprios-dados",
	[securityHelper.verifyJWT],
	async (req: Request, res: Response) => {
		const usuario = await model.Usuario.findByPk(req.id_usuario, {
			attributes: ["id", "nome", "email", "otp_habilitado", "otp_tipo", "senha"],
		});

		return res.status(200).send(usuario);
	},
);

routeBuilder.put(
	router,
	process.env.BASE_URL + "/api/v1/rpc/atualizar-proprios-dados",
	[securityHelper.verifyJWT],
	async (req: Request, res: Response) => {
		const usuario = (await model.Usuario.findByPk(
			req.id_usuario,
		)) as Usuario;

		await usuario.update({
			nome: req.body.nome,
			senha: req.body.senha
				? bcrypt.hashSync(req.body.senha, 10)
				: undefined,
		});

		return res
			.status(200)
			.json({ message: "Dados atualizados com sucesso" });
	},
);

/**
 * Rota para habilitar OTP
 */
routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rpc/habilitar-otp",
	[securityHelper.verifyJWT],
	async function (req: Request, res: Response) {
		const usuario = (await model.Usuario.findByPk(
			req.id_usuario,
		)) as Usuario;

		if (!usuario) {
			throw new HttpException(401, "Usuário não encontrado");
		}

		if (usuario.otp_habilitado) {
			throw new HttpException(401, "Usuário já possui autenticação 2FA");
		}

		const otp = await otpService.setupOtp(usuario);

		QRCode.toDataURL(otp, (err: any, qrCode: string) => {
			if (err) {
				return res.status(500).json({
					status: "fail",
					message: "Error while generating QR Code",
				});
			}
			res.json({
				qrCode,
			});
		});
	},
);

/**
 * Rota para confirmar a habilitação do OTP
 */
routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rpc/confirmar-habilitar-otp",
	[securityHelper.verifyJWT],
	async function (req: Request, res: Response) {
		const usuario = (await model.Usuario.findByPk(
			req.id_usuario,
		)) as Usuario;

		if (!usuario) {
			throw new HttpException(401, "Usuário não encontrado");
		}

		if (usuario.otp_habilitado) {
			throw new HttpException(401, "Usuário já possui autenticação 2FA");
		}

		await otpService.habilitarOtp(usuario, req.body.otp, req.body.tipo);

		return res.status(200).json({ message: "OTP habilitado" });
	},
);

/**
 * Rota para desabilitar OTP
 */
routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rpc/desabilitar-otp",
	[securityHelper.verifyJWT],
	async function (req: Request, res: Response) {
		const usuario = (await model.Usuario.findByPk(
			req.id_usuario,
		)) as Usuario;

		if (!usuario) {
			throw new HttpException(401, "Usuário não encontrado");
		}

		if (!usuario.otp_habilitado) {
			throw new HttpException(401, "Usuário não possui autenticação 2FA");
		}

		await usuario.update({
			otp_habilitado: false,
			otp_secret: null,
		});

		return res.status(200).json({ message: "OTP desabilitado" });
	},
);

/**
 * Rota para enviar um email OTP
 */
routeBuilder.post(
	router,
	process.env.BASE_URL + "/api/v1/rpc/enviar-email-otp",
	[securityHelper.verifyJWT],
	async function (req: Request, res: Response) {
		const usuario = (await model.Usuario.findByPk(
			req.id_usuario,
		)) as Usuario;

		if (!usuario) {
			throw new HttpException(401, "Usuário não encontrado");
		}

		await otpService.enviarEmailOtp(usuario);

		return res.status(200).json({ message: "E-mail enviado" });
	},
);

module.exports = router;
