export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download.fbackup.com/download/setup/fbsetup-full.exe'],
});
