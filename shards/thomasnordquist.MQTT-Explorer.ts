export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'thomasnordquist',
		repo: 'MQTT-Explorer',
	},
	urls: [
		'https://github.com/thomasnordquist/MQTT-Explorer/releases/download/{github.rawTag}/MQTT-Explorer-Setup-{version}.exe',
	],
});
