export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SFTtech',
		repo: 'openage',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
