export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://download.scdn.co/SpotifyFullSetupX64.exe',
		'https://download.scdn.co/SpotifyFullSetupARM64.exe',
	],
});
