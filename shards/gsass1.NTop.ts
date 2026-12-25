export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gsass1',
		repo: 'NTop',
	},
	urls: [
		{
			url: 'https://github.com/gsass1/NTop/releases/download/{github.rawTag}/ntop.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
