export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.garmin.com/software/BaseCamp_475.exe'],
});
