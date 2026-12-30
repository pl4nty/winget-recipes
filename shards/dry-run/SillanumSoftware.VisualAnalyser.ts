export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.sillanumsoft.org/Download/VAsetup.exe'],
});
