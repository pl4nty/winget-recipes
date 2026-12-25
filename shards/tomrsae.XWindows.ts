export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tomrsae',
		repo: 'XWindows',
	},
	urls: [
		{
			url: 'https://github.com/tomrsae/XWindows/releases/download/{github.rawTag}/XWindows_installer.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
