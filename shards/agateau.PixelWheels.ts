export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agateau',
		repo: 'pixelwheels',
	},
	urls: [
		'https://github.com/agateau/pixelwheels/releases/download/{github.rawTag}/pixelwheels-{version}-windows64.zip',
	],
});
