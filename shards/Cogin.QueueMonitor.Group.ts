function queueMonitor(regex: RegExp, file: string) {
	return defineShard({
		strategy: 'page-match',
		pageMatch: {
			url: 'https://www.cogin.com/QueueMonitor/download.php',
			regex,
		},
		urls: [`https://www.cogin.com/download/qm/${file}{version}.exe`],
		releaseNotes: {
			releaseNotesUrl: 'https://www.cogin.com/QueueMonitor/history.php',
		},
	});
}

export default {
	'Cogin.QueueMonitor.Pro': queueMonitor(/QueueMonitorPro(\d+(?:\.\d+)+)\.exe/i, 'QueueMonitorPro'),
	'Cogin.QueueMonitor.Std': queueMonitor(
		/file=QueueMonitorStd(\d+(?:\.\d+)+)\.exe/i,
		'QueueMonitorStd',
	),
};
