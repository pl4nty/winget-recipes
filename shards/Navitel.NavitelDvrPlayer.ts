export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: [
		'https://download.navitel.com/update/DVRPlayer/WINDOWS/navitel-dvr-player-setup.latest.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://download.navitel.com/update/DVRPlayer/WINDOWS/navitel-dvr-player-setup.latest.exe',
		header: 'etag',
	},
	replace: true,
});
