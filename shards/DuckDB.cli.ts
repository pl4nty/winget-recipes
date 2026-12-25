export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'duckdb',
		repo: 'duckdb',
		method: 'api-sort',
		assetRegex: /^duckdb[_-]cli-windows-(?:amd64|arm64)\.zip$/i,
	},
});
