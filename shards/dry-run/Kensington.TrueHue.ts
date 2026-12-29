export default defineShard({
	strategy: 'json',
	version: {
		source: 'display',
	},
	json: {
		url: 'https://accoblobstorageus.blob.core.windows.net/software/version/konnect/knt_win.json',
		path: 'download_url',
	},
	urls: ['download_url'],
});
