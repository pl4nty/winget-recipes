export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sindresorhus',
		repo: 'caprine',
	},
	urls: [
		{
			url: 'https://github.com/sindresorhus/caprine/releases/download/{github.rawTag}/Caprine-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
