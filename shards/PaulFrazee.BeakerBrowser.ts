export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'beakerbrowser',
		repo: 'beaker',
	},
	urls: [
		'https://github.com/beakerbrowser/beaker/releases/download/{github.rawTag}/beaker-browser-setup-{version}.exe',
	],
});
