export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'NicolasConstant',
		repo: 'sengi-electron',
	},
	urls: [
		{
			url: 'https://github.com/NicolasConstant/sengi-electron/releases/download/{github.rawTag}/Sengi-{version}-win.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
