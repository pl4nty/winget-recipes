export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'arostad',
		repo: 'IPbind',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^IPbind-Installer-v\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
