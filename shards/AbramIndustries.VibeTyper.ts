export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cdn.vibetyper.com/releases/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://vibetyper.com/changelog',
	},
});
