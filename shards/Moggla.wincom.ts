export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Moggla',
		repo: 'wincom',
	},
	urls: [
		{
			url: 'https://github.com/Moggla/wincom/releases/download/v{version}/wincom.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/Moggla/wincom/releases/download/v{version}/wincom.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
