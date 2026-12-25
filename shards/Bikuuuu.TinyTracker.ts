export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Bikuuuu',
		repo: 'tiny-tracker',
	},
	urls: [
		'https://github.com/Bikuuuu/tiny-tracker/releases/download/{github.rawTag}/TinyTracker-Setup-{version}-x64.exe',
	],
});
