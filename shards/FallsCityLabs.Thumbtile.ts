export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://fallscitylabs.com/thumbtile/download/',
		regex: /download\/Thumbtile-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://fallscitylabs.com/thumbtile/download/Thumbtile-Setup-{version}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://fallscitylabs.com/thumbtile/download/' },
});
