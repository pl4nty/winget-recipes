export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'byCrookie',
		repo: 'TypeCode',
	},
	urls: [
		{
			url: 'https://github.com/byCrookie/TypeCode/releases/download/{github.rawTag}/TypeCode.Wpf.Setup.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
