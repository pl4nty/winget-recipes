export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.copytrans.net/bin/Install_CopyTransControlCenter.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.copytrans.net/bin/Install_CopyTransControlCenter.exe',
		header: 'etag',
	},
});
