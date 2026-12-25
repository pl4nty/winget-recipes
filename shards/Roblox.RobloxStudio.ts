export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://setup.rbxcdn.com/RobloxStudioInstaller.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://setup.rbxcdn.com/RobloxStudioInstaller.exe',
		header: 'etag',
	},
	replace: true,
});
