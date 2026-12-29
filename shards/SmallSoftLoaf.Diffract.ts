export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.getdiffract.com/latest.json',
		path: 'version',
	},
	urls: [
		{
			url: 'https://releases.getdiffract.com/diffract-{version}-windows-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	releaseNotes: {
		source: 'markdown',
		sourceUrl: 'https://releases.getdiffract.com/changelog-{version}.md',
		releaseNotesUrl: 'https://releases.getdiffract.com/changelog-{version}.md',
		cleanup: false,
	},
});
