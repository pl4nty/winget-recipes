export default defineShard({
	strategy: 'static',
	version: {
		source: 'file',
	},
	urls: [
		{
			url: 'https://harelzadok.github.io/asmrun/asmrun%20Installer.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	state: {
		source: 'response-header',
		url: 'https://harelzadok.github.io/asmrun/asmrun%20Installer.exe',
		header: 'etag',
	},
	replace: true,
});
