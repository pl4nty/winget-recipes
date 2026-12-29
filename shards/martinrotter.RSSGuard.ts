export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'martinrotter',
		repo: 'rssguard',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
