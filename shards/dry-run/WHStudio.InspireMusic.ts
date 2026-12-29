export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WHStudio',
		repo: 'InspireMusic',
		method: 'api-latest',
		assetRegex: /^InspireMusic_\d+(?:[._]\d+)*_x64-setup\.exe$/i,
	},
});
