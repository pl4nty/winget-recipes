export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arostad',
		repo: 'IPbind',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
