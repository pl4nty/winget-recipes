export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xronocode',
		repo: 'mark',
		method: 'api-latest',
		assetRegex: /x64-setup\.exe$/i,
	},
});
