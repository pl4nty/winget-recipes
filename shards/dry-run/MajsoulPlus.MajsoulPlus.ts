export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MajsoulPlus',
		repo: 'majsoul-plus',
	},
	urls: [
		{
			url: 'https://github.com/MajsoulPlus/majsoul-plus/releases/download/v{version}/Majsoul_Plus-{version}-win32-Setup.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
		{
			url: 'https://github.com/MajsoulPlus/majsoul-plus/releases/download/v{version}/Majsoul_Plus-{version}-win32-Setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
