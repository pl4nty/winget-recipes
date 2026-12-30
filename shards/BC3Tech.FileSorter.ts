export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bc3tech',
		repo: 'filesorter',
		method: 'api-latest',
		assetRegex: /^FileSorter_[\d.]+\.zip$/,
	},
});
