export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JimLiu',
		repo: 'baocut',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^baocut-v(?=\d+(?:[._]\d+)*-build\.\d+$)/,
		assetRegex: /^BaoCut-\d+(?:[._]\d+)*-build\.\d+-win-x64-cuda-setup\.exe$/i,
		perPage: 100,
	},
});
