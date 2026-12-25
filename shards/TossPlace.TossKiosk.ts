export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://electron.tossplace.com/toss-kiosk/latest.yml',
		path: 'version',
	},
	urls: [
		{
			url: 'https://electron.tossplace.com/toss-kiosk/windows/download.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://electron.tossplace.com/toss-kiosk/windows/download_ia32.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
