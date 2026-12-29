export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.matterway.io/assistant/windows/msiPerMachine/latest/matterway-assistant.msi',
	],
});
