export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://bursucm.com/download',
		regex: /<span class="v">(\d+(?:\.\d+)+)<\/span>\s*<span class="d">Installer x64/i,
	},
	urls: [
		{
			url: 'https://bursucm.com/downloads/BURSUcm-Setup-{version}.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://bursucm.com/download/changelog#windows',
	},
});
