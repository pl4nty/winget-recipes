export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.nartacsoftware.com/IISCrypto/IISCryptoCli.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.nartacsoftware.com/IISCrypto/IISCryptoCli.exe',
		header: 'etag',
	},
	replace: true,
});
