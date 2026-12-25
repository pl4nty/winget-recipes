export default defineShard({
	strategy: 'yaml',
	yaml: {
		url: 'https://eew.earthquake.tw/releases/win/x64/latest.yml',
		path: 'version',
	},
	urls: [
		{
			url: 'https://eew.earthquake.tw/releases/win/x64/{data.files.0.url}',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://eew.earthquake.tw/releases/win/ia32/{data.files.0.url|x64|ia32}',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
