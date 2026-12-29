export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CatBraaain',
		repo: 'winconfig',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
