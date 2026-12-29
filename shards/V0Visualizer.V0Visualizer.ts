export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'V0-Visualizer',
		repo: 'desktop-releases',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
