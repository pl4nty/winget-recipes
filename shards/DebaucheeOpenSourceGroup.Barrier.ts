export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'debauchee',
		repo: 'barrier',
	},
	urls: [
		{
			url: 'https://github.com/debauchee/barrier/releases/download/{github.rawTag}/BarrierSetup-{version}-release.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
