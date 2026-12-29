export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'bmatzelle',
		repo: 'gow',
	},
	urls: [
		{
			url: 'https://github.com/bmatzelle/gow/releases/download/{github.rawTag}/Gow-{version}.exe',
			overrides: {
				Architecture: 'x86',
			},
		},
	],
});
