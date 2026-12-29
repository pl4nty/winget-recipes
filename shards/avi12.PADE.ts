export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'avi12',
		repo: 'pade',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
