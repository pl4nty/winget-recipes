export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'feschber',
		repo: 'lan-mouse',
	},
	urls: [
		'https://github.com/feschber/lan-mouse/releases/download/{github.rawTag}/lan-mouse-windows-x86_64.zip',
	],
});
