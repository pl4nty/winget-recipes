export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SnifferLP',
		repo: 'Mnemo',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
