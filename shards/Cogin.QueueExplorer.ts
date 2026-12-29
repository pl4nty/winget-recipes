export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.cogin.com/mq/download.php',
		regex: /download\.php\?file=(\d+(?:\.\d+)+)%2FQueueExplorer/i,
	},
	urls: [
		{
			url: 'https://www.cogin.com/download/mq/download.php?file={version}%2FQueueExplorer{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.cogin.com/mq/qehistory.php',
	},
});
