export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cogin.com/QueueMonitor/download.php',
		regex: /file=QueueMonitorStd(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://www.cogin.com/download/qm/QueueMonitorStd{version}.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.cogin.com/QueueMonitor/history.php',
	},
});
