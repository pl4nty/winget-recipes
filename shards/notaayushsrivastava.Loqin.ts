export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'notaayushsrivastava',
		repo: 'Loqin',
	},
	urls: [
		{
			url: 'https://github.com/notaayushsrivastava/Loqin/releases/download/v{version}/Install_Loqin_WinGet.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
