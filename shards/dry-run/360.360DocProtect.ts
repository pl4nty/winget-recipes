export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://free.360totalsecurity.com/docprotect/dpsetup_en.exe'],
});
