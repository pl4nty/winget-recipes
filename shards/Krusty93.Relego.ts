export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'krusty93',
		repo: 'relego',
		tagRegex: /^cli\/v/,
		method: 'api-sort',
		assetRegex:
			/^(?:relego\-\d+\.\d+\.\d+\-win\-arm64\.exe|relego\-\d+\.\d+\.\d+\-win\-x64\.exe)$/i,
	},
});
