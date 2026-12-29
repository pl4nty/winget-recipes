export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=PCP&latest=true&type=eap',
		path: 'PCP.0.build',
	},
	urls: [
		'https://download.jetbrains.com/python/pycharm-{version}.exe',
		'https://download.jetbrains.com/python/pycharm-{version}-aarch64.exe',
	],
});
