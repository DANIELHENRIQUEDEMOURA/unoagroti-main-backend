const filenames = {
	/**
	 * Tagriz REST.
	 */
	"tagri/api/v1/rest": ["*"],

	/**
	 * Tagriz RPC.
	 */
	"tagri/api/v1/rpc": ["*"],

	/**
	 * ground-recommendation REST.
	 */
	"tagri/axes/technic/ground-recommendation": ["*"],

	/**
	 * plantshield REST.
	 */
	"tagri/axes/environment/plantshield": ["*"],
};

function toFilesList(imports, folder) {
	return [...imports, ...filenames[folder].flatMap(toRelativePaths(folder))];
}

function toRelativePaths(folder) {
	return (filename) => {
		if (filename === "*") {
			return `src/module/${folder}/*`;
		}
		return `../src/module/${folder}/${filename}`;
	};
}

module.exports = Object.keys(filenames).reduce(toFilesList, []);
