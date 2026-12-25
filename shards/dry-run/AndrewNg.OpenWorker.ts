export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'andrewyng',
		repo: 'openworker',
	},
	urls: [
		{
			url: 'https://github.com/andrewyng/openworker/releases/download/v{version}/OpenWorker-windows-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
		'https://github.com/andrewyng/openworker/releases/download/v{version}/OpenWorker-windows.msi',
	],
});
