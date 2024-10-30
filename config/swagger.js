const swaggerUi = require("swagger-ui-express");

const swaggerJSDoc = require("swagger-jsdoc");

var swaggerDefinition = {
	info: {
		title: "API BASE",
		version: "1.0.0",
		description: "Documentação da API BASE",
	},
	host: "localhost:8080",
	basePath: "/",
};

var options = {
	swaggerDefinition: swaggerDefinition,
	apis: [
		"./src/module/tagri/api/v1/rpc/*.js",
		"./src/module/tagri/api/v1/rest/*.js",
		"./src/module/ground-recommendation/api/v1/rest/*.js",
		"./src/module/plantshield/api/v1/rest/*.js",
	],
};

var swaggerSpec = swaggerJSDoc(options);

module.exports = {
	swaggerSpec: swaggerSpec,
	swaggerUi: swaggerUi,
};
