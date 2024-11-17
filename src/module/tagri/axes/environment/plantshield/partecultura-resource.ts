import routeBuilder from "@helper/route-builder";
import securityHelper from "@helper/security-helper";
import express, { Request, Response } from "express";
import {paginate} from "@helper/pagination-painel";
const router = express.Router();
const model = require("@tagri/model");

routeBuilder.get(
    router,
    process.env.BASE_URL + "/axes/environment/plantshield/partecultura",
    [
        securityHelper.verifyJWT,
    ],
    async function (req: Request, resp: Response) {
        const {
            page = 0,
            pageSize = 5,
            orderBy = "createdAt",
            orderDirection = "asc",
            filters = "{}",
        } = req.query;

        let filtersDefinition: Array<object> = [{}];

        let data;
        if (!req.headers.is_paginated) {
            data = await model.PlantshieldCultureParts.findAll({
                order: [["id", "desc"]],
            });
        } else {
            data = await paginate({
                model: model.PlantshieldCultureParts,
                filtersDefinition,
                page,
                pageSize,
                orderBy,
                orderDirection,
                filters,
            });
        }

        return resp.status(200).send(data);
    },
);

module.exports = router;
