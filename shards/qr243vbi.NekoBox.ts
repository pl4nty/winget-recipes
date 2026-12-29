export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'qr243vbi',
		repo: 'nekobox',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:nekobox-\d+(?:[._]\d+)*-windows64-installer\.exe|nekobox-\d+(?:[._]\d+)*-windows-arm64-installer\.exe)$/i,
		perPage: 100,
	},
});
