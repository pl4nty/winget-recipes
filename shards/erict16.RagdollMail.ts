export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'erict16',
		repo: 'ragdoll-mail',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^ragdoll-mail-windows\.zip$/i,
		perPage: 100,
	},
});
