export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=RR&latest=true&type=eap',
		path: 'RR.0.build',
	},
	urls: [
		'https://download.jetbrains.com/rustrover/RustRover-{version}.exe',
		'https://download.jetbrains.com/rustrover/RustRover-{version}-aarch64.exe',
	],
});
