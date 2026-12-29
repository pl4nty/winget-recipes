export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Ancilla-Company',
		repo: 'Subconscious',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^subconscious-setup-x64\.exe$/i,
		perPage: 100,
	},
});
