export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://download01.logi.com/web/ftp/pub/techsupport/gaming/lghub_installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://download01.logi.com/web/ftp/pub/techsupport/gaming/lghub_installer.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://support.logi.com/hc/en-us/articles/360048967733',
	},
	replace: true,
});
