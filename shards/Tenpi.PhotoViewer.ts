export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebits',
		repo: 'Photo-Viewer',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Photo-Viewer-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
