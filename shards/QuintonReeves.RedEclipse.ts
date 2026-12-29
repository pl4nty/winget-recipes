export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'redeclipse',
		repo: 'base',
	},
	urls: [
		{
			url: 'https://github.com/redeclipse/base/releases/download/{github.rawTag}/redeclipse_{version}_win.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
