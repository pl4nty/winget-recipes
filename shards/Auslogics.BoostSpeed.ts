export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://downloads.auslogics.com/en/boost-speed/auslogics-boost-speed-setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://downloads.auslogics.com/en/boost-speed/auslogics-boost-speed-setup.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.auslogics.com/en/software/boost-speed/ajax/history/',
	},
});
