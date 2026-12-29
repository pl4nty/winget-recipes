export default defineShard({
	strategy: 'github-release',
	version: ({ github }) => github.rawTag,
	github: {
		owner: 'odin-lang',
		repo: 'Odin',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^dev-(?=\d+(?:[._]\d+)*-\d+$)/,
		assetRegex: /^odin-windows-amd64-dev-\d+(?:[._]\d+)*-\d+\.zip$/i,
		perPage: 100,
	},
});
