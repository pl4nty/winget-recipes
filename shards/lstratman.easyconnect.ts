export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lstratman',
		repo: 'EasyConnect',
	},
	urls: [
		{
			url: 'https://github.com/lstratman/EasyConnect/releases/download/{github.rawTag}/EasyConnect-{version}.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
