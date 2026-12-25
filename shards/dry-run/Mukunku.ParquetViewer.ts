export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mukunku',
		repo: 'ParquetViewer',
	},
	urls: [
		'https://github.com/mukunku/ParquetViewer/releases/download/v{version}/ParquetViewer_SelfContained.exe',
	],
});
