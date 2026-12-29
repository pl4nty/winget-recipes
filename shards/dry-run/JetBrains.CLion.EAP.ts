export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=CL&latest=true&type=eap',
		path: 'CL.0.build',
	},
	urls: [
		'https://download.jetbrains.com/cpp/CLion-{version}.exe',
		'https://download.jetbrains.com/cpp/CLion-{version}-aarch64.exe',
	],
});
