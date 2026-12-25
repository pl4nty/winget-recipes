export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.reiner-sct.com/treiber-windows',
		regex: /Treiber-Download Version (\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dp.reiner-sct.com/downloads/dp/dp_{version|.|_}.exe'],
});
