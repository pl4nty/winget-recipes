export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://cdn-2.webcatalog.io/singlebox2/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://webcatalog.io/en/singlebox/changelog',
	},
});
