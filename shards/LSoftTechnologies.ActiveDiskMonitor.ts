export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.disk-monitor.com/index.html',
		regex: /class="version">Version (\d+(?:\.\d+)+)</i,
	},
	urls: ['https://download.lsoft.net/DiskMonitorFree.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.disk-monitor.com/history/',
	},
});
