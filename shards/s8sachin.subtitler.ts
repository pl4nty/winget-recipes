export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 's8sachin',
		repo: 'subtitler',
	},
	urls: [
		'https://github.com/s8sachin/subtitler/releases/download/{github.rawTag}/Subtitler-Setup-{version}.exe',
	],
});
