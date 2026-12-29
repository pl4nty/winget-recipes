export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.softorbits.net/qfx-to-pdf-converter/',
		regex: /\s*version='(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.softorbits.com/filesNew/v/{version}/QfxToPdf.exe'],
});
