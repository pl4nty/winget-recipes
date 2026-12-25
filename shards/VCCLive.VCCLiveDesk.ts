export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://storage.googleapis.com/client-installing/WINNT_x86/vcc-client.msi'],
	state: {
		source: 'response-header',
		url: 'https://storage.googleapis.com/client-installing/WINNT_x86/vcc-client.msi',
		header: 'etag',
	},
});
