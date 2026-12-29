export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://e.seewo.com/',
		regex: /EasiDirector_\((\d+)\)\.exe/i,
	},
	urls: ['https://imlizhi-store-https.seewo.com/EasiDirector_({version}).exe'],
});
