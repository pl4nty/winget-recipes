export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'http://f6cte.free.fr/index_anglais.htm',
		regex: /Multipsk (\d+(?:\.\d+)+), Clock/i,
	},
	urls: ['http://f6cte.free.fr/MULTIPSK_setup.exe'],
});
