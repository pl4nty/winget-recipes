export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'plum-221',
		repo: 'alethon-releases',
	},
	urls: [
		{
			url: 'https://github.com/plum-221/alethon-releases/releases/download/v{version}/Alethon-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
