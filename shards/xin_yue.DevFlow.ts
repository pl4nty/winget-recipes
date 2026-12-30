export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'daphnee-ovo',
		repo: 'dev-flow',
		method: 'api-sort',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^dow-v\d+(?:[._]\d+)*-windows-x86_64\.zip$/i,
		perPage: 100,
	},
});
