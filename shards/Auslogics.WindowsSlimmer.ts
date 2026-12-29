export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.auslogics.com/en/windows-slimmer/auslogics-windows-slimmer-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.auslogics.com/en/windows-slimmer/auslogics-windows-slimmer-setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.auslogics.com/en/software/windows-slimmer/ajax/history/',
	},
});
