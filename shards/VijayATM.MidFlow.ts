export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'vijayatm',
		repo: 'MidFlow',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^MidFlow-Setup-x64\.exe$/i,
		perPage: 100,
	},
});
