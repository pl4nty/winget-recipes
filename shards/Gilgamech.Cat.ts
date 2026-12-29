export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gilgamech',
		repo: 'Cat',
	},
	urls: [
		{
			url: 'https://github.com/Gilgamech/Cat/releases/download/{github.rawTag}/Cat.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
