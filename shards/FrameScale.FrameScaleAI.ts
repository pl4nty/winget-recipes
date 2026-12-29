export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'seldin-puce',
		repo: 'framescale',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
