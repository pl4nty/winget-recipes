export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://www.agantty.com/download/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.agantty.com/blog/',
	},
});
