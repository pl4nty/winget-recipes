export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://rigwise.nl/download/'],
		regex: /Rigwise-Setup-(\d+(?:\.\d+)+)/i,
	},
	releaseNotes: { releaseNotesUrl: 'https://rigwise.nl/updates/' },
});
