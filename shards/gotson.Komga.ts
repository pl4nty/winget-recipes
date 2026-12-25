export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://download.komga.org/',
		regex: /id="version">Version <span>(\d+(?:\.\d+)+)</i,
	},
	urls: ['https://download.komga.org/KomgaInstaller.exe'],
});
