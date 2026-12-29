export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'NERvGear',
		repo: 'SAO-Utils',
		method: 'api-latest',
		assetRegex: /^sao_utils_exp\d+_update\d+\.exe$/i,
	},
});
