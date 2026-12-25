export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'RavenProject',
		repo: 'Ravencoin',
		method: 'api-latest',
		assetRegex: /-win64-setup-unsigned\.exe$/i,
	},
});
