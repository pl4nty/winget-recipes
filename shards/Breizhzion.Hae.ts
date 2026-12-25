export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://dl.breizhzion.com/hae/latest.json',
		path: 'files.windows_x64.version',
	},
	urls: ['files.windows_x64.versioned_url'],
	releaseNotes: {
		releaseNotesUrl: 'https://hae.breizhzion.com',
	},
});
