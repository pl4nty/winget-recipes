export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wexond',
		repo: 'browser-base',
	},
	urls: [
		{
			url: 'https://github.com/wexond/browser-base/releases/download/v{version}/Wexond-Web-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://github.com/wexond/browser-base/releases/download/v{version}/Wexond-{version}-win.zip',
		'https://github.com/wexond/browser-base/releases/download/v{version}/Wexond-{version}-ia32-win.zip',
	],
});
