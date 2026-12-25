export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['http://update.bjliveat.com/LumineaRemote/LumineaRemoteSetup.exe'],
	state: {
		source: 'response-header',
		url: 'http://update.bjliveat.com/LumineaRemote/LumineaRemoteSetup.exe',
		header: 'etag',
	},
});
