export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.movavi.com/support/downloads-all.html',
		regex: /\s*fill="#d\d+e\d+e"\s*d="M\d+\.\d+\s*\d+\.\d+a(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://cs18.movavi.com/dl/picverse/1/MovaviPicverseSetup_{version|.|_}_0.exe'],
});
