export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://getpdfstudio.xodo.com/xodopdfstudio/XodoPDFStudio_win64.exe'],
	state: {
		source: 'response-header',
		url: 'https://getpdfstudio.xodo.com/xodopdfstudio/XodoPDFStudio_win64.exe',
		header: 'etag',
	},
	replace: true,
});
