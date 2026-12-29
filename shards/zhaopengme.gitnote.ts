export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zhaopengme',
		repo: 'gitnote',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
