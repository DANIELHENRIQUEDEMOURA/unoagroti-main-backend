import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import express, { Request, Response } from "express";
import HttpException from "@type/http-exception";
import {Transaction} from "sequelize";
const router = express.Router();
const model = require("@tagri/model");

routeBuilder.post(
    router,
    process.env.BASE_URL + "/axes/environment/plantshield/pragas",
    [
        securityHelper.verifyJWT,
    ],
    async function (req: Request, resp: Response) {
        let data;
        if (req.body.id_parte_cultura) {
            data = await model.PlantshieldPests.findAll({
                order: [["id", "desc"]],
                where: {
                    id_parte_cultura: req.body.id_parte_cultura,
                },
            });
        } else {
            data = await model.PlantshieldPests.findAll({
                order: [["id", "desc"]],
            });
        }

        return resp.status(200).send(data);
    },
);

routeBuilder.post(
    router,
    process.env.BASE_URL + "/axes/environment/plantshield/pragas/edit",
    [
        securityHelper.verifyJWT,
    ],
    async function (req: Request, resp: Response) {
        let id = req.body.id;
        const praga = await model.PlantshieldPests.findByPk(id);

        if (!praga) {
            throw new HttpException(404, "Doença não encontrada!");
        }

        await model.sequelize.transaction(async (transaction: Transaction) => {
            await praga.update(req.body);
            return resp.status(200).send({ success: true });
        });
    },
);

module.exports = router;
