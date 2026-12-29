export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://data.services.jetbrains.com/products/releases?code=GW&latest=true&type=release',
		path: 'GW.0.version',
	},
	urls: [
		'https://download.jetbrains.com/idea/gateway/JetBrainsGateway-{version}.exe',
		'https://download.jetbrains.com/idea/gateway/JetBrainsGateway-{version}-aarch64.exe',
	],
});
