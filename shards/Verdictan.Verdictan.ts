export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'verdictan',
		repo: 'packages',
		method: 'api-list',
		tagRegex: /^v?(?=\d)/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
