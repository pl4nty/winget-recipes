export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: ['https://www.nanosystems.com/public/download/Supremo/Windows/standard/stable/Supremo.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.nanosystems.com/public/download/Supremo/Windows/standard/stable/Supremo.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.supremocontrol.com/changelog/',
	},
});
