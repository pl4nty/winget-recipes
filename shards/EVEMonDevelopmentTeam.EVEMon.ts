export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mgoeppner',
		repo: 'evemon',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^EVEMon-install-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
