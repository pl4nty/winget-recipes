export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'giancan',
		repo: 'AutoGR-Toolkit',
		method: 'api-sort',
		assetRegex:
			/^(?:AutoGRT\-Setup_v\d+\.\d+_win\-x64\.exe|AutoGRT\-Setup_v\d+\.\d+_win\-x86\.exe)$/i,
	},
});
