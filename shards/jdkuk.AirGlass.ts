export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jdkuk',
		repo: 'AirGlass',
	},
	urls: [
		'https://github.com/jdkuk/AirGlass/releases/download/v{version}/AirGlass-Setup-{version}.exe',
	],
});
