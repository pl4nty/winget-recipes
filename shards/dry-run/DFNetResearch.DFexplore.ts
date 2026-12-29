export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dfnetresearch.com/dfdiscover-cdms/downloads/',
		regex: /(\d+(?:\.\d+)+)apps\/DFexplore_\d+(?:_\d+)+\.msi/i,
	},
	urls: [
		'https://www.dfnetresearch.com/wp-content/uploads/dfdiscover/{version}apps/DFexplore_{version|.|_}.msi',
	],
});
