export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://pcdownload.britymessenger.com/pcclient/BrityMessenger_Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://pcdownload.britymessenger.com/pcclient/BrityMessenger_Setup.exe',
		header: 'etag',
	},
	replace: true,
});
