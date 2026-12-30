export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'display',
	},
	github: {
		owner: 'lka',
		repo: 'excel2zugferd',
	},
	urls: [
		{
			url: 'https://github.com/lka/excel2zugferd/releases/download/{github.rawTag}/setup_excel2zugferd_x6432_{github.rawTag}.0.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
