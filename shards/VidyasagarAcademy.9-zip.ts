export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dsvakola',
		repo: '9-zip',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^9-zip_\d+(?:[._]\d+)*_x64-setup\.exe$/i,
		perPage: 100,
	},
});
