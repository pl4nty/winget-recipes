export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.advancedinstaller.com/tools/Hover.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.advancedinstaller.com/tools/Hover.msi',
		header: 'etag',
	},
});
