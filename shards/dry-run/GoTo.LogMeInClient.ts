export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://secure.logmein.com/LogMeInClientApp.msi'],
});
