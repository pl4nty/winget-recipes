export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moebits',
		repo: 'Waifu2x-GUI',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^Waifu2x-GUI-Setup-\d+(?:[._]\d+)*\.exe$/i,
		perPage: 100,
	},
});
