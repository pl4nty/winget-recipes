export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://buil.astrosurf.com/isis-software.html',
		regex: /\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://buil.astrosurf.com/download/isis_{version|.|_}.zip'],
});
