export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'myiam-io',
		repo: 'homebrew-tap',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^due2-cli-v(?=\d+(?:[._]\d+)*$)/,
		assetRegex: /^due2-cli-\d+(?:[._]\d+)*-windows-x64\.zip$/i,
		perPage: 100,
	},
});
