export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.advancedinstaller.com/tools/packit.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.advancedinstaller.com/tools/packit.msi',
		header: 'etag',
	},
	replace: true,
});
