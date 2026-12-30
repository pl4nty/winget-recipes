export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://emdesk.eastmoney.com/pc_activity/Pages/VIPTrade/pages/',
		regex: /dfcft(\d+)\.exe/i,
	},
	urls: ['https://swdlcdn.eastmoney.com/swc{version}_free_new/dfcft{version}.exe'],
});
