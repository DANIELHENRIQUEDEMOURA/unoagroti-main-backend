import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import express, { Request, Response } from "express";
const router = express.Router();
const model = require("@tagri/model");

const Sequelize = require("sequelize");
const Op = Sequelize.Op;

routeBuilder.post(
    router,
    process.env.BASE_URL + "/axes/environment/plantshield/produtos",
    [
        securityHelper.verifyJWT,
    ],
    async function (req: Request, resp: Response) {
        let data;
        const { type } = req.body;
        const nameOfProblem = req.body.nameOfProblem;
        const idPragaOrDoenca = req.body.idPragaOrDoenca;

        if (nameOfProblem === "id_praga" && type === "biologico") {
            data = await model.PlantshieldProducts.findAll({
                order: [["id", "desc"]],
                where: {
                    classe: {
                        [Op.like]: "%Inseticida%"
                    },
                },
            });
        } else if (
            nameOfProblem === "id_doenca" &&
            type === "biologico"
        ) {
            data = await model.PlantshieldProducts.findAll({
                order: [["id", "desc"]],
                where: {
                    classe: {
                        [Op.like]: "%Fungicida%"
                    },
                },
            });
        } else {
            data = await model.PlantshieldProducts.findAll({
                order: [["id", "desc"]],
                where: {
                    tipo: type
                },
            });
        }

        return resp.status(200).send(data);
    },
);

module.exports = router;
