export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://github.com/IconsetApp/iconset/releases/latest/download/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://iconset.io/changelog',
	},
});
