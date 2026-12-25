export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.greenlinknetworks.com/assets/downloads/greenlink_softphone.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.greenlinknetworks.com/assets/downloads/greenlink_softphone.msi',
		header: 'etag',
	},
	replace: true,
});
