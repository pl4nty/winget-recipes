export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://calibre-ebook.com/whats-new',
		regex: /">Release:\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://download.calibre-ebook.com/{version}.0/calibre-64bit-{version}.0.msi'],
});
