export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aayushlbef',
		repo: 'Nepali-Date-Widget',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
