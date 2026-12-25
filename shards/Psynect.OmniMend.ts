export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://crashpro-inference.psynect.workers.dev/releases/latest-installer.json',
		path: 'version',
	},
	urls: ['installer_url'],
	releaseNotes: {
		releaseNotesUrl: 'https://omnimend.com/changelog',
	},
});
