export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Squarebow',
		repo: 'Orfeo',
	},
	urls: [
		'https://github.com/Squarebow/Orfeo/releases/download/v{version}/Orfeo-Setup-{version}.exe',
	],
});
