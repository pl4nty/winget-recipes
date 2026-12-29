export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=IIU&latest=true&type=eap',
		path: 'IIU.0.build',
	},
	urls: [
		'https://download.jetbrains.com/idea/idea-{version}.exe',
		'https://download.jetbrains.com/idea/idea-{version}-aarch64.exe',
	],
});
