export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=DG&latest=true&type=eap',
		path: 'DG.0.build',
	},
	urls: [
		'https://download.jetbrains.com/datagrip/datagrip-{version}.exe',
		'https://download.jetbrains.com/datagrip/datagrip-{version}-aarch64.exe',
	],
});
