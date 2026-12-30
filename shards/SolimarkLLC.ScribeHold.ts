export default defineShard({
	strategy: 'appinstaller',
	appinstaller: {
		url: 'https://updates.scribehold.com/ScribeHold.appinstaller',
	},
	releaseNotes: { releaseNotesUrl: 'https://scribehold.com/downloads' },
});
