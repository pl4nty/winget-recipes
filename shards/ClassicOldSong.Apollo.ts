export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ClassicOldSong',
		repo: 'Apollo',
	},
	urls: [
		'https://github.com/ClassicOldSong/Apollo/releases/download/{github.rawTag}/Apollo-{version}.exe',
	],
});
