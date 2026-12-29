export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=GO&latest=true&type=eap',
		path: 'GO.0.build',
	},
	urls: [
		'https://download.jetbrains.com/go/goland-{version}.exe',
		'https://download.jetbrains.com/go/goland-{version}-aarch64.exe',
	],
});
