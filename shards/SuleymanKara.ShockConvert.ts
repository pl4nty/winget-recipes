export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'suleyman-kara',
		repo: 'shock-convert',
	},
	urls: [
		{
			url: 'https://github.com/suleyman-kara/shock-convert/releases/download/{github.rawTag}/shock-convert-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
