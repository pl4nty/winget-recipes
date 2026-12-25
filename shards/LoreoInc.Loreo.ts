export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'farrokh',
		repo: 'loreo-releases',
		method: 'api-sort',
		assetRegex: /_x64-setup\.exe$/i,
	},
});
