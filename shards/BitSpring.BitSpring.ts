export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'crash2bash',
		repo: 'bitspring',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
