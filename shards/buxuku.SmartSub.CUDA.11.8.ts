export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'buxuku',
		repo: 'SmartSub',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
