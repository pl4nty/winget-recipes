export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.helpndoc.com/download/',
		regex: /latest_version="(\d+(?:\.\d+)+)"/i,
	},
	urls: ['https://dl.ibe-software.com/hnd/helpndoc-setup-{version}.exe'],
});
