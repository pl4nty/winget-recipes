export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ytdl-org',
		repo: 'ytdl-nightly',
	},
	urls: ['https://github.com/ytdl-org/ytdl-nightly/releases/download/{version}/youtube-dl.exe'],
});
