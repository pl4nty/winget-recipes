export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://developer.android.com/tools/agents/android-cli/release-notes',
		regex: /="Version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: ['https://dl.google.com/android/cli/{version}/windows_x86_64/android.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://developer.android.com/tools/agents/android-cli/release-notes',
	},
});
