export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'squigit-org',
		repo: 'squigit',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^ocr-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^squigit-ocr-win-x64\.zip$/i,
		perPage: 100,
	},
});
