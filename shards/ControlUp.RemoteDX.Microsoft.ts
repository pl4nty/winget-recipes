export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.controlup.com/RemoteDX/microsoft/windows/curdx-windows-microsoft.msi'],
	state: {
		source: 'response-header',
		url: 'https://downloads.controlup.com/RemoteDX/microsoft/windows/curdx-windows-microsoft.msi',
		header: 'etag',
	},
	replace: true,
});
