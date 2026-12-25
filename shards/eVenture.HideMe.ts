export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://hide.me/download/windows'],
		regex: /\/Hide\.me-Setup-(\d+(?:\.\d+)+)\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://hide.me/en/software/windows',
	},
});
