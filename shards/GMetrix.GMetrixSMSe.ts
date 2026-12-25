export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://releases.gmetrix.net/smse/latest/win/latest.yml',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.gmetrix.net/',
	},
});
