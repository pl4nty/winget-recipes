export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aaditya19saini',
		repo: 'calamitus-',
	},
	urls: [
		'https://github.com/aaditya19saini/calamitus-/releases/download/{github.rawTag}/launch.exe',
	],
});
