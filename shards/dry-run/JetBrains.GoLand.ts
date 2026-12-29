export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=GO&latest=true&type=release',
		path: 'GO.0.version',
	},
	urls: [
		'https://download.jetbrains.com/go/goland-{version}.exe',
		'https://download.jetbrains.com/go/goland-{version}-aarch64.exe',
	],
});
