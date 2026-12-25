export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'portfolio-performance',
		repo: 'portfolio',
	},
	urls: [
		{
			url: 'https://github.com/portfolio-performance/portfolio/releases/download/{github.rawTag}/PortfolioPerformance-{version}-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
