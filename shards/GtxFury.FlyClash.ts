export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GtxFury',
		repo: 'FlyClash',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
