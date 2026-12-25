export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.controlup.com/RemoteDX/vmware/windows/curdx-windows-vmware.msi'],
	state: {
		source: 'response-header',
		url: 'https://downloads.controlup.com/RemoteDX/vmware/windows/curdx-windows-vmware.msi',
		header: 'etag',
	},
	replace: true,
});
