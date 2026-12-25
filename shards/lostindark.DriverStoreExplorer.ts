export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lostindark',
		repo: 'DriverStoreExplorer',
	},
	urls: [
		{
			url: 'https://github.com/lostindark/DriverStoreExplorer/releases/download/{github.rawTag}/DriverStoreExplorer-{github.rawTag}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
