export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'VoTT',
	},
	urls: [
		{
			url: 'https://github.com/microsoft/VoTT/releases/download/v{version}/vott-{version}-win32.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
