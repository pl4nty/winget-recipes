export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ActivityWatch',
		repo: 'activitywatch',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*b\d+$)/,
		assetRegex: /^activitywatch-v\d+(?:[._]\d+)*b\d+-windows-x86_64-setup\.exe$/i,
		perPage: 100,
	},
});
