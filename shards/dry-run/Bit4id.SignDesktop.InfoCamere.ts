export default defineShard({
	strategy: 'static',
	version: { source: 'display' },
	urls: [
		{
			url: 'https://id.infocamere.it/assets/software/infocameresign_win.zip',
			overrides: { Architecture: 'x64' },
		},
	],
});
