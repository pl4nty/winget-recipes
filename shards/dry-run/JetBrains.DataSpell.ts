export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=DS&latest=true&type=release',
		path: 'DS.0.version',
	},
	urls: [
		'https://download.jetbrains.com/python/dataspell-{version}.exe',
		'https://download.jetbrains.com/python/dataspell-{version}-aarch64.exe',
	],
});
