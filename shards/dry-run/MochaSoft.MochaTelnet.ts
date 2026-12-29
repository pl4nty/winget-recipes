export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.mochasoft.dk/telnet.msi'],
});
