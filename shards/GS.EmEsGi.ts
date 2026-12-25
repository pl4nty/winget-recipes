export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'elGiova',
		repo: 'EmEsGi',
		method: 'api-list',
		tagRegex: /-self-contained$/,
		assetRegex: /_self-contained\.exe$/i,
	},
	version: '{version}.0',
});
