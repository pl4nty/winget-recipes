export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mbelgin',
		repo: 'PivBO',
	},
	urls: [
		{
			url: 'https://github.com/mbelgin/PivBO/releases/download/v{version}/PivBO-windows.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
