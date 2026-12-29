export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'perritodeck',
		repo: 'perritodeck',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^perritodeck-\d+(?:[._]\d+)*-windows-x64-setup\.exe$/i,
		perPage: 100,
	},
});
