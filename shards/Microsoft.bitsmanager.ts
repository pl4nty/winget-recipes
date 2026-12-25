export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'BITS-Manager',
	},
	urls: [
		{
			url: 'https://github.com/microsoft/BITS-Manager/releases/download/{github.rawTag}/BITSManager.msi',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
	version: {
		source: 'display',
	},
});
