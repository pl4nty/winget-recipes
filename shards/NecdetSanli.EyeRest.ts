export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'necdetsanli',
		repo: 'EyeRest',
	},
	urls: [
		{
			url: 'https://github.com/necdetsanli/EyeRest/releases/download/{github.rawTag}/Necdetanl.EyeRest20-20-20Reminder_{version}.0_x64__fdpcex3k5p6ep.msix',
			overrides: {
				Architecture: 'x64',
			},
		},
		{
			url: 'https://github.com/necdetsanli/EyeRest/releases/download/{github.rawTag}/EyeRest-{version}-setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
