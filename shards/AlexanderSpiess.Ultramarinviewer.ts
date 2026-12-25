export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.ultramarinviewer.de/',
		regex: /\/assets\/Ultramarinviewer-(\d+(?:-\d+)+)\.msi/i,
	},
	version: '{version|-|.}',
	urls: ['https://www.ultramarinviewer.de/assets/Ultramarinviewer-{version}.msi'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.ultramarinviewer.de/',
	},
});
