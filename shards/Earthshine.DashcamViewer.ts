export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://dashcamviewer.com/free-trial/',
		regex: /filedn\.com\/l2s8TAtm4VASBX72ds0zYD8\/dcv\/DashcamViewerWin_v(\d+(?:\.\d+)+)\.zip/i,
	},
	urls: [
		{
			url: 'https://filedn.com/l2s8TAtm4VASBX72ds0zYD8/dcv/DashcamViewerWin_v{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
			nestedInstallerMatches: ['dcvSetup.exe'],
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://dashcamviewer.com/whats-new/',
	},
});
