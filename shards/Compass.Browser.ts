export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Compass-Browser',
		repo: 'Compass',
	},
	urls: [
		'https://github.com/Compass-Browser/Compass/releases/download/v{version}/CompassSetup-{version}.exe',
	],
});
