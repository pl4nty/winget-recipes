export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'itldg',
		repo: 'DocImageDownload',
	},
	urls: [
		'https://github.com/itldg/DocImageDownload/releases/download/{github.rawTag}/DocImageDownload.zip',
	],
});
