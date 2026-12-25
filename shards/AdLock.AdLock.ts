export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.adlock.com/windows/Adlock_Installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.adlock.com/windows/Adlock_Installer.exe',
		header: 'etag',
	},
});
