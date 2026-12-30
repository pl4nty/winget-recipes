export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://cdn.kobo.com/downloads/desktop/kobodesktop/kobosetup.exe'],
});
