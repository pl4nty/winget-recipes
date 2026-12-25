export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://electron.tossplace.com/toss-pos/latest.yml',
		path: 'version',
	},
	urls: [
		{
			url: 'https://electron.tossplace.com/toss-pos/windows/download.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://electron.tossplace.com/toss-pos/windows/download_x64.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
