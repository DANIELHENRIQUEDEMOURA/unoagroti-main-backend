//APENAS para desenvolvimento. Remover depois que usar AWS
import { Request, Response, Router } from "express";
import { v4 as uuidv4 } from "uuid";
import multer from "multer";
import path from "path";
import fs from "fs";
import securityHelper from "@helper/security-helper";

const router = Router();

// Crie a pasta de upload, se não existir
const uploadDir = path.join(__dirname, "..", "..", "..", "uploads");
if (!fs.existsSync(uploadDir)) {
	fs.mkdirSync(uploadDir, { recursive: true });
}

// Configure o multer para armazenamento local
const storage = multer.diskStorage({
	destination: function (req, file, cb) {
		cb(null, uploadDir);
	},
	filename: function (req, file, cb) {
		const randomUuid = uuidv4();
		const extension = path.extname(file.originalname);
		cb(null, `${randomUuid}${extension}`);
	}
});

const upload = multer({ storage }).array("file");

router.post(
	process.env.BASE_URL + "/api/v1/rpc/upload-file",
	securityHelper.verifyJWT,
	async function (req: Request, resp: Response) {
		await upload(req, resp, async function (err: any) {
			if (err) {
				return resp.status(500).json({ error: err.message });
			}
			// Verifica se o arquivo foi enviado
			if (!req.files || !req.files.length) {
				return resp.status(500).json({ error: "Arquivo não enviado" });
			}

			// Retorna o caminho do arquivo
			// @ts-ignore
			const fileLink = path.join(uploadDir, (req.files[0] as any).filename);
			return resp.status(200).send({
				message: "Arquivo enviado com sucesso",
				link: fileLink,
			});
		});
	}
);

module.exports = router;


/*
import { Request, Response, Router } from "express";
const router = Router();
const multer = require("multer");
const multerS3 = require("multer-s3");
import { v4 as uuidv4 } from "uuid";

import aws from "aws-sdk";
import securityHelper from "@helper/security-helper";

function getCredencials() {
	const spacesEndpoint = new aws.Endpoint(
		String(process.env.DO_SPACE_ENDPOINT),
	);
	const s3 = new aws.S3({
		endpoint: spacesEndpoint,
		accessKeyId: process.env.DO_SPACE_ACCESS_KEY,
		secretAccessKey: process.env.DO_SPACE_SECRET,
	});

	return s3;
}

const upload = multer({
	storage: multerS3({
		s3: getCredencials(),
		bucket: process.env.DO_SPACE_BUCKET,
		acl: "public-read",
		key: async function (req: any, file: any, cb: any) {
			const randomUuid = uuidv4();
			const extension = file.originalname.split(".").pop();
			const filePath = `${process.env.DO_SPACE_BASE_PATH}/${randomUuid}.${extension}`;
			cb(null, filePath);
		},
		contentType: multerS3.AUTO_CONTENT_TYPE,
	}),
}).array("file");

router.post(
	process.env.BASE_URL + "/api/v1/rpc/upload-file",
	securityHelper.verifyJWT,
	async function (req: Request, resp: Response) {
		await upload(req, resp, async function (err: any) {
			if (err) {
				return resp.status(500).json({ error: err.message });
			}
			// get link to file uploaded
			if (!req.files) {
				return resp.status(500).json({ error: "Arquivo não enviado" });
			}
			const fileLink = (req.files[0] as any).location;
			return resp.status(200).send({
				message: "Arquivo enviado com sucesso",
				link: fileLink,
			});
		});
	},
);

module.exports = router;
*/
