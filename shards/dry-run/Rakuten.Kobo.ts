export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.kobo.com/downloads/desktop/kobodesktop/kobosetup.exe'],
});
