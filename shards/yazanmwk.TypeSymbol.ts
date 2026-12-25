export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'yazanmwk',
		repo: 'TypeSymbol',
		method: 'api-sort',
		assetRegex: /^typesymbol-v\d+(?:\.\d+)+-x86_64-pc-windows-msvc\.zip$/i,
	},
});
