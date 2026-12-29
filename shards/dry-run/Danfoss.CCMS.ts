export default defineShard({
	strategy: 'page-match',
	version: '{version}.0',
	pageMatch: {
		url: 'https://www.turbocoroem.com/en/categories-page/compressor-software/',
		regex: /"><\/i>CCMS\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://www.turbocoroem.com/media/jggl2d5e/ccmstoolkit-v5-setup.zip'],
});
