export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Anakin-bb8',
		repo: 'Nuitka-GUI-NPTE',
		tagRegex: /^NPTE/,
	},
	urls: [
		{
			url: 'https://github.com/Anakin-bb8/Nuitka-GUI-NPTE/releases/download/{github.rawTag}/NPTESetup{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
