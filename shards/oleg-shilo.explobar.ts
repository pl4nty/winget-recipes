export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleg-shilo',
		repo: 'explobar',
	},
	urls: [
		{
			url: 'https://github.com/oleg-shilo/explobar/releases/download/v{version}/explobar.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
