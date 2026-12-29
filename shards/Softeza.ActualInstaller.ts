export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.actualinstaller.com/download/ActualInstallerFree10-online.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.actualinstaller.com/download/ActualInstallerFree10-online.exe',
		header: 'etag',
	},
	replace: true,
});
