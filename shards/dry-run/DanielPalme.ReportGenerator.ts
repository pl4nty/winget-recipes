export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'danielpalme',
		repo: 'ReportGenerator',
	},
	urls: [
		{
			url: 'https://github.com/danielpalme/ReportGenerator/releases/download/v{version}/ReportGenerator_{version}.zip',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
