export default defineShard({
	strategy: 'page-match',
	version: '{version}.0.0',
	pageMatch: {
		url: 'https://easymorph.com/download',
		regex: />Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://easymorph.com/download/EasyMorph.Setup630.zip'],
});
