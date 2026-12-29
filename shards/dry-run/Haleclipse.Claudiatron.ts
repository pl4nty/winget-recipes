export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Haleclipse',
		repo: 'Claudiatron',
		method: 'api-latest',
		assetRegex: /^claudiatron-\d+(?:[._]\d+)*-setup\.exe$/i,
	},
});
