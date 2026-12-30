export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Chaython',
		repo: 'Windows-Maintenance-Tool',
	},
	urls: [
		{
			url: 'https://github.com/Chaython/Windows-Maintenance-Tool/releases/download/{github.rawTag}/WindowsMaintenanceTool.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
