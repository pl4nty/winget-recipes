export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yetone',
		repo: 'magpie',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
