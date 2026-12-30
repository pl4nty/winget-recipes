export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasperapp',
		repo: 'jasper',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^jasper_v\d+(?:[._]\d+)*_windows_setup\.exe$/i,
		perPage: 100,
	},
});
