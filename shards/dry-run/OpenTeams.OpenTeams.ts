export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'openteams-lab',
		repo: 'openteams',
		method: 'api-latest',
		assetRegex: /^openteams-windows-x64\.msi$/i,
	},
});
