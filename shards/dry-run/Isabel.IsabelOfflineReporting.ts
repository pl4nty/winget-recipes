export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://library.isabel.eu/msi/OfflineReporting.msi'],
});
