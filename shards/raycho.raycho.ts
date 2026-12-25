export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'raychosystem',
		repo: 'raycho-release',
	},
	urls: [
		'https://github.com/raychosystem/raycho-release/releases/download/{github.rawTag}/raycho-win.exe',
	],
});
