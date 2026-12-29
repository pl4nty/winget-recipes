export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.ok2kkw.com/vusc4win_eng.htm',
		regex: /VUSC_setup_(\d+)\.zip/i,
	},
	urls: ['https://www.ok2kkw.com/vusc/vusc4win/VUSC_setup_{version}.zip'],
});
