export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.helpandmanual.com/news/',
		regex: /\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.helpandmanual.com/download/snipsvg-setup.exe'],
});
