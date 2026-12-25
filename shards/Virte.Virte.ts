export default defineShard({
	strategy: 'electron-builder',
	electronBuilder: {
		url: 'https://virte.app/downloads/desktop/latest.yml',
	},
	urls: [
		{
			url: 'https://virte.app/downloads/desktop/Virte-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
