export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'islandmed',
		repo: 'SculptForge',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^SculptForge-\d+(?:[._]\d+)*-windows-x86_64\.exe$/i,
		perPage: 100,
	},
});
