export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://elsword-us.dn.playkog.com/Download/Downloader/ElswordInstaller_NA(64bit).exe'],
	state: {
		source: 'response-header',
		url: 'https://elsword-us.dn.playkog.com/Download/Downloader/ElswordInstaller_NA(64bit).exe',
		header: 'etag',
	},
	replace: true,
});
