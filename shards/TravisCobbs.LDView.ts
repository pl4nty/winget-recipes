export default defineShard({
	strategy: 'github-release',
	version: '{version}.0.0',
	github: {
		owner: 'tcobbs',
		repo: 'ldview',
		method: 'api-latest',
	},
	urls: [
		{
			url: 'https://github.com/tcobbs/ldview/releases/download/{github.rawTag}/LDView-{version|.|}00.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/tcobbs/ldview/releases/download/{github.rawTag}/LDView64-{version|.|}00.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
