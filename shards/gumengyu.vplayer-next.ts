export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'GuMengYu',
		repo: 'music-you',
	},
	urls: [
		'https://github.com/GuMengYu/music-you/releases/download/{github.rawTag}/music-you.Setup.{version}.exe',
	],
});
