export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Omibranch',
		repo: 'gitty',
		method: 'api-latest',
		assetRegex: /^gitty\.exe$/,
	},
});
