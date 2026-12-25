export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://go.microsoft.com/fwlink/?LinkId=2265055'],
		regex: /\/MediaCreationTool_(\d+H\d)\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl:
			'https://learn.microsoft.com/en-us/windows/release-health/status-windows-10-22h2',
	},
	replace: true,
});
