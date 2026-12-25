export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://clownfish-translator.com/voicechanger/download/download64f.php'],
		regex: /VoiceChanger64f\((\d+(?:\.\d+)+)\)\.exe$/i,
	},
	version: '{version}.0.0',
	releaseNotes: {
		releaseNotesUrl: 'https://clownfish-translator.com/voicechanger/',
	},
});
