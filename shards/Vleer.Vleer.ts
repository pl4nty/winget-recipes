export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Vleerapp',
		repo: 'Vleer',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-beta\.\d+$)/,
		assetRegex: /^Vleer_\d+(?:[._]\d+)*-beta\.\d+_x64-setup\.msi$/i,
		perPage: 100,
	},
});
