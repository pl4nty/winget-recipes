export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'xmikos',
		repo: 'qspectrumanalyzer',
	},
	urls: [
		{
			url: 'https://github.com/xmikos/qspectrumanalyzer/releases/download/{github.rawTag}/QSpectrumAnalyzer-{version}-win-x64.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
