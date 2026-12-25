export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TheAbider',
		repo: 'RackStack',
	},
	urls: [
		{
			url: 'https://github.com/TheAbider/RackStack/releases/download/v{version}/RackStack.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
