export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.datev.de/download/smartit/smartitconnect.exe'],
});
