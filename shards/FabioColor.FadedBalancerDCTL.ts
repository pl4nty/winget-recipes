export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fabiocolor',
		repo: 'Faded-Balancer-DCTL',
	},
	urls: [
		{
			url: 'https://github.com/fabiocolor/Faded-Balancer-DCTL/releases/download/{github.rawTag}/FadedBalancerDCTL-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
