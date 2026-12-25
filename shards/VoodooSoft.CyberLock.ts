export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		{
			url: 'https://cyberlock.global/downloads/InstallCyberLock.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://cyberlock.global/downloads/InstallCyberLock.exe',
		header: 'etag',
	},
	replace: true,
});
