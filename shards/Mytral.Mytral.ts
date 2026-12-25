export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dvorka',
		repo: 'mytral',
	},
	urls: [
		{
			url: 'https://github.com/dvorka/mytral/releases/download/v{version}/mytral-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
