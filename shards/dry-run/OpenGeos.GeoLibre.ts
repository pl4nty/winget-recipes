export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'opengeos',
		repo: 'GeoLibre',
	},
	urls: [
		'https://github.com/opengeos/GeoLibre/releases/download/v{version}/GeoLibre.Desktop_{version}_x64-setup.exe',
	],
});
