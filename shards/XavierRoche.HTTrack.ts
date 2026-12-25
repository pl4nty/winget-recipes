export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://download.httrack.com/cserv.php3?File=httrack_x64.exe'],
		regex: /\/httrack_x64-(\d+(?:\.\d+)+)\.exe$/i,
	},
	urls: [
		{
			url: 'https://download.httrack.com/httrack_x64-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.httrack.com/history.txt',
	},
});
