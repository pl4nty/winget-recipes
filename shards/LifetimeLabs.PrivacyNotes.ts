export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://releases.privacynotes.app/latest.json',
		path: 'version',
	},
	urls: ['https://releases.privacynotes.app/{version}/PrivacyNotes_x64-setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://privacynotes.app/changelog',
	},
});
