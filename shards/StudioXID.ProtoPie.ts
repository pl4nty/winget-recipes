export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://cdn.protopie.io/studio/release-notes.json',
		path: 'releases.0.version',
	},
	urls: ['https://release.protopie.io/ProtoPie-{version}-x64-Setup.exe'],
	releaseNotes: {
		releaseNotesUrl: 'https://www.protopie.io/support/releases',
	},
});
