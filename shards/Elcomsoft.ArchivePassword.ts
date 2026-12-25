export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://download.elcomsoft.com/archpr_setup_en.msi'],
	state: {
		source: 'response-header',
		url: 'https://download.elcomsoft.com/archpr_setup_en.msi',
		header: 'etag',
	},
	replace: true,
});
