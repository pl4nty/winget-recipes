export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://plugin.fileopen.com/current/FileOpenInstaller64.msi'],
	state: {
		source: 'response-header',
		url: 'https://plugin.fileopen.com/current/FileOpenInstaller64.msi',
		header: 'etag',
	},
	replace: true,
});
