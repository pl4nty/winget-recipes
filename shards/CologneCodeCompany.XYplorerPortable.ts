export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.xyplorer.com/download.php?bit=64',
		regex: /(\d+\.\d+\.\d{4}) \(64-bit/i,
	},
	urls: [
		{
			url: 'https://www.xyplorer.com/download/xyplorer64_{version}_noinstall.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.xyplorer.com/whatsnew.php',
	},
});
