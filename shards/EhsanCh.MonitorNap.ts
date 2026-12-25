export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'EhsanCh',
		repo: 'MonitorNap',
	},
	urls: [
		{
			url: 'https://github.com/EhsanCh/MonitorNap/releases/download/{github.rawTag}/MonitorNap.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
