export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cogin.com/QueueMonitor/download.php',
		regex: /QueueMonitorPro(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.cogin.com/download/qm/QueueMonitorPro{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.cogin.com/QueueMonitor/history.php',
	},
});
