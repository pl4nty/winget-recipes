export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ytdl-org',
		repo: 'youtube-dl',
	},
	urls: ['https://github.com/ytdl-org/youtube-dl/releases/download/{github.rawTag}/youtube-dl.exe'],
});
