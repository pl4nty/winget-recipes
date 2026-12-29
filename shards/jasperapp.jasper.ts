export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasperapp',
		repo: 'jasper',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
