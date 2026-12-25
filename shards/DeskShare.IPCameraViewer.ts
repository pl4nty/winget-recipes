export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.deskshare.com/download/ipcv/IPCameraViewer.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.deskshare.com/download/ipcv/IPCameraViewer.exe',
		header: 'last-modified',
	},
	replace: true,
});
