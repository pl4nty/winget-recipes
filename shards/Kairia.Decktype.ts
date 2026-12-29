export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://kairia.fr/',
		regex:
			/\s*\d+-\d+h\d+a\d+\s*\d+\s*\d+\s*\d+\s*\d+\s*\d+\s*\d+v\d+a\d+\s*\d+\s*\d+\s*\d+\s*\d+-\.\d+\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://releases.decktype.com/Decktype_{version}.0_x64-setup.exe'],
});
