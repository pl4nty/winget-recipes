export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.postbox-inc.com/download/success-win',
		regex: /postbox-(\d+(?:\.\d+)+)-win32\.exe/i,
	},
	urls: ['https://dist.postbox-inc.com/{version}/win/postbox-{version}-win32.exe'],
});
