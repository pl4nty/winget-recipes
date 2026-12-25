export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MaverickMartyn',
		repo: 'youtube-music-desktop',
	},
	urls: [
		'https://github.com/MaverickMartyn/youtube-music-desktop/releases/download/{github.rawTag}/youtube-music-desktop-setup-{version}.exe',
	],
});
