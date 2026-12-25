export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'LukeBriggsDev',
		repo: 'Pepys',
		method: 'api-sort',
		assetRegex: /win.*installer\.exe$/i,
		perPage: 100,
	},
});
