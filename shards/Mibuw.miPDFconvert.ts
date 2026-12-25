export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Mibuw',
		repo: 'miPDFconvert',
	},
	urls: [
		{
			url: 'https://github.com/Mibuw/miPDFconvert/releases/download/{github.rawTag}/miPDFconvertSetup_{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
