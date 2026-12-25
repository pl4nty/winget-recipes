export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'monsterkodi',
		repo: 'kalk',
	},
	urls: [
		{
			url: 'https://github.com/monsterkodi/kalk/releases/download/{github.rawTag}/kalk-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
