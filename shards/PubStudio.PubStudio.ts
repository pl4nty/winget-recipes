export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pubstudioapp.com/download',
		regex: /PubStudio-Setup-(\d+(?:\.\d+)+)\.exe/i,
	},
	urls: ['https://downloads.pubstudioapp.com/installer/{version}/PubStudio-Setup-{version}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://pubstudioapp.com/download' },
});
