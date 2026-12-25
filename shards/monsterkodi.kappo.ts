export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'monsterkodi',
		repo: 'kappo',
	},
	urls: [
		{
			url: 'https://github.com/monsterkodi/kappo/releases/download/{github.rawTag}/kappo-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
