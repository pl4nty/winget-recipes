export default defineShard({
	strategy: 'json',
	json: {
		url: 'https://fresh.superwhisper.com/check',
		path: 'version',
	},
	urls: ['platforms.windows-x86_64.url', 'platforms.windows-aarch64.url'],
});
