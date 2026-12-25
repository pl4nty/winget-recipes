export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://www.fileshredder.org/files/file_shredder_setup.exe'],
	state: {
		source: 'response-header',
		url: 'https://www.fileshredder.org/files/file_shredder_setup.exe',
		header: 'etag',
	},
});
