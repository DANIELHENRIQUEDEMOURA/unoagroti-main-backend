import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import express, { Request, Response } from "express";
import HttpException from "@type/http-exception";
import {Transaction} from "sequelize";
const router = express.Router();
const model = require("@tagri/model");

routeBuilder.post(
    router,
    process.env.BASE_URL + "/axes/environment/plantshield/doencas",
    [
        securityHelper.verifyJWT,
    ],
    async function (req: Request, resp: Response) {
        let data;
        if (req.body.id_parte_cultura) {
            data = await model.PlantshieldDiseases.findAll({
                order: [["id", "desc"]],
                where: {
                    id_parte_cultura: req.body.id_parte_cultura,
                },
            });
        } else {
            data = await model.PlantshieldDiseases.findAll({
                order: [["id", "desc"]],
            });
        }
        return resp.status(200).send(data);
    },
);

routeBuilder.post(
    router,
    process.env.BASE_URL + "/axes/environment/plantshield/doencas/edit",
    [
        securityHelper.verifyJWT,
    ],
    async function (req: Request, resp: Response) {
        let id = req.body.id;
        const doenca = await model.PlantshieldDiseases.findByPk(id);

        if (!doenca) {
            throw new HttpException(404, "Doença não encontrada!");
        }

        await model.sequelize.transaction(async (transaction: Transaction) => {
            await doenca.update(req.body);
            return resp.status(200).send({ success: true });
        });
    },
);

module.exports = router;
