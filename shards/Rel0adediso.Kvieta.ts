export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Rel0adediso',
		repo: 'Kvieta-app',
		method: 'api-latest',
		assetRegex: /^Kvieta-\d+(?:[._]\d+)*-win-x64\.msi$/i,
	},
});
