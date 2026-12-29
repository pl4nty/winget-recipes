export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.everbridge.net/files/windows/Everbridge360.msi',
		'https://download.everbridge.net/files/windows/Everbridge360.msix',
	],
});
