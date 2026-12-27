export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.brianapps.net/sizer/',
		regex: /href=["']\/sizer\/sizer(\d+)\.msi["']/i,
	},
	version: {
		source: 'display',
	},
	urls: ['https://www.brianapps.net/sizer/sizer{version}.msi'],
});
