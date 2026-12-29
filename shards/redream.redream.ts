export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://redream.io/download',
		regex: /\/download\/redream\.x86_64-windows-v(?<version>\d+(?:\.\d+)+)\.zip/i,
	},
	urls: ['https://redream.io/download/redream.x86_64-windows-v{version}.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://redream.io/download',
	},
});
