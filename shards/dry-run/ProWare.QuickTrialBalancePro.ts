export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0.0',
	pageMatch: {
		url: 'https://www.proware-cpa.biz/',
		regex: /\s*Tax\s*Year\s*(\d+)/i,
	},
	urls: ['https://proware-cpa.biz/demos/qtbpro/setup.exe'],
});
