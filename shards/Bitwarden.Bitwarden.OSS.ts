export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bitwarden',
		repo: 'clients',
		method: 'api-list',
		tagRegex: /^desktop-v/,
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.(?:appx|exe)$/i,
	},
});
