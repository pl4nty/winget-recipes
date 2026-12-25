export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://vps3.flaxengine.com/store/builds/InstallFlax.exe'],
	state: {
		source: 'response-header',
		url: 'https://vps3.flaxengine.com/store/builds/InstallFlax.exe',
		header: 'etag',
	},
	replace: true,
});
