export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MBQbUtils',
		repo: 'BulkStartStop',
	},
	urls: [
		{
			url: 'https://github.com/MBQbUtils/BulkStartStop/releases/download/{github.rawTag}/BulkStartStop_setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
