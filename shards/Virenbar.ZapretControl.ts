export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Virenbar',
		repo: 'ZapretControl',
		method: 'api-latest',
		assetRegex: /^ZapretControl-\d+(?:\.\d+)*\.zip$/i,
	},
});
