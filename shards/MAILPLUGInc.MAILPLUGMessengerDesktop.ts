export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://static.mailplug.com/messenger/setup/prod/MAILPLUG%20Messenger%20Desktop-Windows-Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://static.mailplug.com/messenger/setup/prod/MAILPLUG%20Messenger%20Desktop-Windows-Setup.exe',
		header: 'etag',
	},
	replace: true,
});
