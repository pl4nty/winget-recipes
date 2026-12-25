export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://phrasevault.app/download/windows'],
		regex: /\/PhraseVault-Setup-(?<version>\d+(?:\.\d+)+)\.exe$/i,
	},
	releaseNotes: {
		releaseNotesUrl: 'https://phrasevault.app',
	},
});
