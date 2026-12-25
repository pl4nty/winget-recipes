export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'makhlwf',
		repo: 'accessible_youtube_downloader_pro',
	},
	urls: [
		'https://github.com/makhlwf/accessible_youtube_downloader_pro/releases/download/v{version}/HexPlayer.exe',
	],
});
