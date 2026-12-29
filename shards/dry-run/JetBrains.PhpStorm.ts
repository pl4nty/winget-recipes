export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=PS&latest=true&type=release',
		path: 'PS.0.version',
	},
	urls: [
		'https://download.jetbrains.com/webide/PhpStorm-{version}.exe',
		'https://download.jetbrains.com/webide/PhpStorm-{version}-aarch64.exe',
	],
});
