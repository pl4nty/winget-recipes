export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.dfnetresearch.com/dfdiscover-cdms/downloads/',
		regex: /(\d+(?:\.\d+)+)apps\/DFsend_\d+(?:_\d+)+\.msi/i,
	},
	urls: [
		'https://www.dfnetresearch.com/wp-content/uploads/dfdiscover/{version}apps/DFsend_{version|.|_}.msi',
	],
});
