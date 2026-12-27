export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'maojindao55',
		repo: 'etcder',
	},
	urls: [
		{
			url: 'https://github.com/maojindao55/etcder/releases/download/v{version}/EtcderV{version}.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
