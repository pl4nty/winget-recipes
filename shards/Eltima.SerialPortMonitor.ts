export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://cdn.electronic.us/products/spm/windows/download/serial_port_monitor.exe'],
	state: {
		source: 'response-header',
		url: 'https://cdn.electronic.us/products/spm/windows/download/serial_port_monitor.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl:
			'https://help.electronic.us/support/solutions/articles/44002214674-what-s-new-in-this-version-of-serial-port-monitor',
	},
});
