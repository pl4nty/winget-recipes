export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'silviuk',
		repo: 'Luminark',
	},
	urls: [
		{
			url: 'https://github.com/silviuk/Luminark/releases/download/v{version}/Luminark-Setup-v{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
