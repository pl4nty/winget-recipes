export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://web-cdn.melodics.com/download/MelodicsV2Installer.exe'],
	state: {
		source: 'response-header',
		url: 'https://web-cdn.melodics.com/download/MelodicsV2Installer.exe',
		header: 'etag',
	},
});
