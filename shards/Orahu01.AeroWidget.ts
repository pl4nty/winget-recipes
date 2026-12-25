export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Orahu01',
		repo: 'aerowidget',
	},
	urls: [
		'https://github.com/Orahu01/aerowidget/releases/download/v{version}/AeroWidget-Setup-{version}.exe',
	],
});
