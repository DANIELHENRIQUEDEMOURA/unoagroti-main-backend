const Arena = require("bull-arena");
const express = require("express");
const router = express.Router();
const Bee = require("bee-queue");

// const arena = Arena({
// 	Bee,
// 	queues: [
// {
// 	name: "NOME_FILA",
// 	hostId: "baseapi",
// 	type: "bee",
// 	redis: {
// 		port: process.env.REDIS_PORT,
// 		host: process.env.REDIS_HOST,
// 		username: process.env.REDIS_USERNAME,
// 		password: process.env.REDIS_PASSWORD,
// 		tls: process.env.REDIS_USERNAME ? {} : undefined,
// 	},
// },
// ],
// });

// router.use(process.env.BASE_URL + "/arena", arena);

module.exports = router;
