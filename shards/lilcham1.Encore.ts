export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lilcham1',
		repo: 'youtube-music-desktop',
	},
	urls: [
		'https://github.com/lilcham1/youtube-music-desktop/releases/download/v{version}/Encore-Setup-{version}.exe',
	],
});
