export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://download.magicdesktop.com/MagicDesktopKiosk.exe'],
	state: {
		source: 'response-header',
		url: 'https://download.magicdesktop.com/MagicDesktopKiosk.exe',
		header: 'etag',
	},
	replace: true,
});
