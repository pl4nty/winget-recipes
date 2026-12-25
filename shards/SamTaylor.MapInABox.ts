export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sjtaylor82',
		repo: 'MapInABox',
	},
	urls: [
		{
			url: 'https://github.com/sjtaylor82/MapInABox/releases/download/{github.rawTag}/MapInABox-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
