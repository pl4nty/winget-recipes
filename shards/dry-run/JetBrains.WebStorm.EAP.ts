export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=WS&latest=true&type=eap',
		path: 'WS.0.build',
	},
	urls: [
		'https://download.jetbrains.com/webstorm/WebStorm-{version}.exe',
		'https://download.jetbrains.com/webstorm/WebStorm-{version}-aarch64.exe',
	],
});
