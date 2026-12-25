export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://newsleecher.com/software/',
		regex: /Latest Final Version : <span[^>]*>(\d+\.\d+) Final</i,
	},
	version: '{version}.0.0',
	urls: ['https://newsleecher.com/nl_setup.exe'],
});
