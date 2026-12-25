export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'DevSkim',
		method: 'api-sort',
		assetRegex: /^(?:DevSkim_CLI_netcoreapp_\d+\.\d+\.\d+\.zip)$/i,
	},
});
