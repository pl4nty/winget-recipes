export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dsvakola',
		repo: '9-zip',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
