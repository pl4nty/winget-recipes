export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://stelliverse.fr/download.php'],
		regex: /Stelliverse_(\d+(?:\.\d+)+)/i,
		maxRedirects: 2,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://gitlab.com/drrakendu78/Stelliverse/-/releases/v{version}',
	},
});
