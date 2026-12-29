export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'peng2132',
		repo: 'WaftMail',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
