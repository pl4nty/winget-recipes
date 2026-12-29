export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dangalcan',
		repo: 'shoal',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
