export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.itopupdate.com/dl/itop-data-recovery-setup.exe'],
	replace: true,
});
