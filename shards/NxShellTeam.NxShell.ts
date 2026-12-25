export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nxshell',
		repo: 'nxshell',
		method: 'api-latest',
		assetRegex: /^NxShell-x64-win-\d+(?:\.\d+)+-\d+\.exe$/i,
	},
});
