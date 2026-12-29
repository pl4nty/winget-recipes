export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'V0-Visualizer',
		repo: 'V0-Visualizer-App',
	},
	urls: [
		'https://github.com/V0-Visualizer/V0-Visualizer-App/releases/download/v{version}/V0-Visualizer-Setup-{version}.exe',
	],
});
