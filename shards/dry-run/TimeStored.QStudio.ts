export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://www.timestored.com/qstudio/files/qstudio.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
		{
			url: 'https://www.timestored.com/qstudio/files/qstudio-setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.timestored.com/qstudio/download',
	},
	replace: true,
});
