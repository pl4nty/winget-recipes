export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lupanostefano',
		repo: 'versocon',
	},
	urls: [
		{
			url: 'https://github.com/lupanostefano/versocon/releases/download/{github.rawTag}/versocon-setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
