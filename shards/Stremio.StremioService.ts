export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Stremio',
		repo: 'stremio-service',
	},
	urls: [
		{
			url: 'https://github.com/Stremio/stremio-service/releases/download/v{version}/stremio-service-windows.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
