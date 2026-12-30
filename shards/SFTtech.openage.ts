export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SFTtech',
		repo: 'openage',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:openage-v\d+(?:[._]\d+)*-x86-installer\.exe|openage-v\d+(?:[._]\d+)*-amd64-installer\.exe)$/i,
		perPage: 100,
	},
});
