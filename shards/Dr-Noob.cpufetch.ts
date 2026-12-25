export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Dr-Noob',
		repo: 'cpufetch',
	},
	urls: [
		'https://github.com/Dr-Noob/cpufetch/releases/download/{github.rawTag}/cpufetch_x86-64_windows.exe',
	],
});
