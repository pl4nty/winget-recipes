export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'winpython',
		repo: 'winpython',
		method: 'api-latest',
		assetRegex: /^Winpython64-\d+(?:[._]\d+)*dotb\d+(?:[._]\d+)*\.exe$/i,
	},
});
