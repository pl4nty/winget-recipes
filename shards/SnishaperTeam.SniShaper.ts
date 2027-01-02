export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SnishaperTeam',
		repo: 'SniShaper',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.exe$/i,
	},
});
