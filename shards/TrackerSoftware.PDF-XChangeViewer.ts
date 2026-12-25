export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://downloads.pdf-xchange.com/PXCViewer_x64.msi'],
	state: {
		source: 'response-header',
		url: 'https://downloads.pdf-xchange.com/PXCViewer_x64.msi',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.pdf-xchange.com/product/pdf-xchange-viewer',
	},
	replace: true,
});
