export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sylviiu',
		repo: 'ezytdl',
	},
	urls: [
		{
			url: 'https://github.com/sylviiu/ezytdl/releases/download/{github.rawTag}/ezytdl-win32.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
