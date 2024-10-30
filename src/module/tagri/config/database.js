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
//para migrar os schemas localmente:
//cd src/module/tagri
//npx sequelize-cli db:migrate
//para colocar os dados padroes:
//npx sequelize-cli db:seed:all