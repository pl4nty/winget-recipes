export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.itopupdate.com/dl/itop-screenshot-setup.exe'],
	replace: true,
});
