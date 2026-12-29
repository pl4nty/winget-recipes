export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cristiangirlea',
		repo: 'tidedesk',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-alpha\.\d+$)/,
		assetRegex: /^tidedesk-\d+(?:[._]\d+)*-alpha\.\d+-windows-x64\.zip$/i,
		perPage: 100,
	},
});
