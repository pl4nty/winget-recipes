export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.chadsoft.co.uk/ctools/setup/ctoolssetup.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.chadsoft.co.uk/ctools/setup/ctoolssetup.msi',
		header: 'etag',
	},
	replace: true,
});
