export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CathedralOS',
		repo: 'Omega',
		method: 'api-list',
		kind: 'all',
		tagRegex: /^v(?=\d+(?:[._]\d+)*-alpha\.\d+$)/,
		assetRegex: /^omega-\d+(?:[._]\d+)*-alpha\.\d+-x86_64-pc-windows-msvc\.zip$/i,
		perPage: 100,
	},
});
