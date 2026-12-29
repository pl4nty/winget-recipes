export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.itopupdate.com/dl/itop_pdf_setup.exe'],
	replace: true,
});
