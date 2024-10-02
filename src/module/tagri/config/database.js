const db = require("../../../../config/databases");

module.exports = {
	development: {
		...db.development,
		migrationStorageTableschema: "tagri",
	},
	test: {
		...db.test,
		migrationStorageTableschema: "tagri",
	},
	production: {
		...db.prod,
		migrationStorageTableschema: "tagri",
	},
};
