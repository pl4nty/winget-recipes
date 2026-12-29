export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://pexer.modhyt.org/changelog/',
		regex: /releases\/pexer-v(\d+\.\d+\.\d+-alpha)\.exe/i,
	},
	urls: ['https://pexer.modhyt.org/download/releases/pexer-v{version}.exe'],
	releaseNotes: { releaseNotesUrl: 'https://pexer.modhyt.org/changelog/' },
});
