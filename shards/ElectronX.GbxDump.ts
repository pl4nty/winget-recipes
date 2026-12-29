export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'Electron-x',
		repo: 'GbxDump',
		method: 'api-latest',
		assetRegex: /^gbxdump\.zip$/i,
	},
});
