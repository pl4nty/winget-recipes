export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mrobirasm',
		repo: 'soporteKM2-releases',
	},
	urls: [
		{
			url: 'https://github.com/mrobirasm/soporteKM2-releases/releases/download/{github.rawTag}/soporteKM-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
