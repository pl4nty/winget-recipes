export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=WS&latest=true&type=release',
		path: 'WS.0.version',
	},
	urls: [
		'https://download.jetbrains.com/webstorm/WebStorm-{version}.exe',
		'https://download.jetbrains.com/webstorm/WebStorm-{version}-aarch64.exe',
	],
});
