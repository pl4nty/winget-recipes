export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mhogomchungu',
		repo: 'media-downloader',
	},
	urls: [
		'https://github.com/mhogomchungu/media-downloader/releases/download/{version}/MediaDownloaderQt5-{version}.setup.exe',
	],
});
