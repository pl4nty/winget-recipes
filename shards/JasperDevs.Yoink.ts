export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasperdevs',
		repo: 'yoink',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
