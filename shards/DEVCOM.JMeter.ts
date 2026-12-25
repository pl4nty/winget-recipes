export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DevelopersCommunity',
		repo: 'cmake-jmeter',
	},
	urls: [
		{
			url: 'https://github.com/DevelopersCommunity/cmake-jmeter/releases/download/{github.rawTag}/JMeter-{version}-win32.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
