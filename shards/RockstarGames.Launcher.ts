export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: ['https://gamedownloads.rockstargames.com/public/installer/Rockstar-Games-Launcher.exe'],
	state: {
		source: 'response-header',
		url: 'https://gamedownloads.rockstargames.com/public/installer/Rockstar-Games-Launcher.exe',
		header: 'etag',
	},
	replace: true,
});
