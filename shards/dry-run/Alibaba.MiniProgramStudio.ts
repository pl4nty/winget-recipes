export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://hpmweb.alipay.com/tinyApp/queryAppUpdate/latest.yml?productId=TINY_APP_IDE_WINDOWS&productVersion=1.0.0&osType=ANDROID&forceCheckByUser=true',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://opendocs.alipay.com/mini/ide/stable_log',
	},
});
