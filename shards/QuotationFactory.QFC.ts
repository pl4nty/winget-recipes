export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'quotationfactory',
		repo: 'qf_cli',
		method: 'api-list',
		kind: 'all',
		assetRegex: /^qfc-win-(?:x64|arm64)\.zip$/i,
	},
});
