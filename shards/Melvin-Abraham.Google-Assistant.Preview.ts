export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Melvin-Abraham',
		repo: 'Google-Assistant-Unofficial-Desktop-Client',
		method: 'api-list',
		kind: 'prerelease',
		perPage: 100,
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
