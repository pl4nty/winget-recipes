export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sigstore',
		repo: 'rekor',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^rekor-cli-windows-amd64\.exe$/i,
		perPage: 100,
	},
});
