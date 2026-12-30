export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'htxryan',
		repo: 'c5',
		method: 'api-latest',
		assetRegex: /^c5-ide-[\w.-]+-x64-setup\.exe$/,
	},
});
