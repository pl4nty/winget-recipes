export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BilibiliVideoDownload',
		repo: 'BilibiliVideoDownload',
	},
	urls: [
		'https://github.com/BilibiliVideoDownload/BilibiliVideoDownload/releases/download/{github.rawTag}/BilibiliVideoDownload.Setup.{version}.exe',
	],
});
