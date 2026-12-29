export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.easygps.com/download/SetupEasyGPS.exe'],
});
