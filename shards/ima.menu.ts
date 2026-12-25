export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iMAboud',
		repo: 'iMA-Menu',
	},
	urls: [
		{
			url: 'https://github.com/iMAboud/iMA-Menu/releases/download/{github.rawTag}/iMA.Menu.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
