export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fmesasc',
		repo: 'revela',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex:
			/^(?:Revela_\d+(?:[._]\d+)*_x64-setup\.exe|Revela_\d+(?:[._]\d+)*_x64_en-US\.msi)$/i,
		perPage: 100,
	},
});
