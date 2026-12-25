export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Querz',
		repo: 'mcaselector',
	},
	urls: [
		{
			url: 'https://github.com/Querz/mcaselector/releases/download/{version}/mcaselector-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
