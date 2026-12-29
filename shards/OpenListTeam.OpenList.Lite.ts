export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OpenListTeam',
		repo: 'OpenList',
		method: 'api-latest',
		assetRegex: /^(?!.*(?:darwin|mac|linux|android)).*\.zip$/i,
	},
});
