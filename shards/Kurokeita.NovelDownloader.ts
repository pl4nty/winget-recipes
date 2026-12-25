export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kurokeita',
		repo: 'novel-downloader',
	},
	urls: [
		'https://github.com/kurokeita/novel-downloader/releases/download/{github.rawTag}/novel-downloader-windows-x86_64.zip',
	],
});
