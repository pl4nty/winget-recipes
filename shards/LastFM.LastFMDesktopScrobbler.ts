export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.last.fm/download/windows-scrobbler'],
		regex: /\/LastFM_Scrobbler_(\d+(?:\.\d+)+)\.msi$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.last.fm/about/trackmymusic',
	},
});
