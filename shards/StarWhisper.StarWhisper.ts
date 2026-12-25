export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://starwhisper.ai/downloads/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://starwhisper.ai/changelog',
	},
});
