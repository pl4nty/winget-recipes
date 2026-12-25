export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.osforensics.com/downloads/osfmount.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.osforensics.com/downloads/osfmount.exe',
		header: 'etag',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.osforensics.com/tools/mount-disk-images.html',
	},
});
