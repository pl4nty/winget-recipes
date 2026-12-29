export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://mimocode-cdn.xiaomimimo.com/mimocode/mimodesktopai/manifest.json',
		path: 'platforms.mac-arm64.version',
	},
	urls: ['platforms.win-x64.url'],
});
