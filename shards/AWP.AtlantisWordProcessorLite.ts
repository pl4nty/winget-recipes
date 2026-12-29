export default defineShard({
	strategy: 'redirect-match',
	redirectMatch: {
		url: ['https://www.atlantiswordprocessor.com/download/awp_lite_setup.exe'],
		regex:
			/atlantis_word_processor_lite_(?<major>\d+)_(?<minor>\d+)_(?<patch>\d+)_(?<build>\d+)\.exe/i,
	},
	version: '{captures.major}.{captures.minor}.{captures.patch}.{captures.build}',
	releaseNotes: {
		releaseNotesUrl: 'https://www.atlantiswordprocessor.com/en/news/release_notes.php',
	},
});
