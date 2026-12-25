export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bezzad',
		repo: 'Downloader.Desktop',
	},
	urls: [
		'https://github.com/bezzad/Downloader.Desktop/releases/download/{github.rawTag}/Downloader-win-x64.zip',
	],
});
