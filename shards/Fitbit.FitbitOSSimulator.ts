export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://simulator-updates.fitbit.com/stable.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://dev.fitbit.com/release-notes/fitbit-os-simulator/',
	},
});
