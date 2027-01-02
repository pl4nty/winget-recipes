export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://upkit.qianji.app/qj.json',
		regex: /qianji_(\d+(?:[._]\d+)+)\.exe/i,
	},
	urls: ['https://app.qianjiapp.com/qianji_{version}.exe'],
});
