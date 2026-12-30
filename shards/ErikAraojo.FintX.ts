export default defineShard({
	strategy: 'github-release',
	version: '{version}.0',
	github: {
		owner: 'namigop',
		repo: 'FintX',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^rel-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^FintXSetup-win-x64\.exe$/i,
		perPage: 100,
	},
});
