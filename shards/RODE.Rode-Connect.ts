export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://rode.com/de/release-notes/rode-connect',
		regex: /&quot;version&quot;:&quot;Version (\d+(?:\.\d+)+)(?: \(WINDOWS ONLY\))?&quot;/i,
	},
	urls: ['https://update.rode.com/connect/RODE_Connect_WIN.zip'],
	releaseNotes: {
		releaseNotesUrl: 'https://rode.com/de/release-notes/rode-connect',
	},
});
