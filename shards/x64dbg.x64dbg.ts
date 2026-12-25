export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'x64dbg',
		repo: 'x64dbg',
		method: 'api-latest',
		assetRegex: /^snapshot_\d{4}-\d{2}-\d{2}_\d{2}-\d{2}\.zip$/i,
	},
});
