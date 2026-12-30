export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ndbeals',
		repo: 'winssh-pageant',
		method: 'api-latest',
		assetRegex: /\.msi$/i,
	},
});
