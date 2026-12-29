export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'XWolfOverride',
		repo: 'DuckDNS',
	},
	urls: [
		{
			url: 'https://github.com/XWolfOverride/DuckDNS/releases/download/{github.rawTag}/DuckDNS.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
