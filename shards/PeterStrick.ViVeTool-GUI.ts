export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PeterStrick',
		repo: 'ViVeTool-GUI',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
