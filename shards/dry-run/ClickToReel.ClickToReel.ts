export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://pub-fc05b938d30a4b4595ca4ca87370fec3.r2.dev/NeuralScreen/windows/downloads.json',
		path: 'version',
	},
	urls: [
		'https://pub-fc05b938d30a4b4595ca4ca87370fec3.r2.dev/NeuralScreen/windows/Click%20to%20Reel_{version}_x64-setup.exe',
	],
});
