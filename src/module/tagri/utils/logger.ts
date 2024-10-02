import { createLogger, format } from "winston";
import LokiTransport from "winston-loki";

const options = {
	format: format.json(),
	transports: [] as any[],
};

if (process.env.LOKI_HOST_TAGRIZ) {
	const lokiTransport = new LokiTransport({
		host: process.env.LOKI_HOST_TAGRIZ,
		basicAuth: `${process.env.LOKI_USER_TAGRIZ}:${process.env.LOKI_PASSWORD_TAGRIZ}`,
		onConnectionError: (err) => {
			console.error(err);
		},
	});

	options.transports.push(lokiTransport);
}

const logger = createLogger(options);

export default logger;
