export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.easefilter.com/download/MonitorFilterSetup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.easefilter.com/download/MonitorFilterSetup.exe',
		header: 'last-modified',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.easefilter.com/info/easefilter_changeset.txt',
	},
	replace: true,
});
