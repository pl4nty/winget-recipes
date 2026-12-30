export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'timestored',
		repo: 'qstudio',
	},
	urls: [
		{
			url: 'https://github.com/timestored/qstudio/releases/download/{github.rawTag}/qstudio-setup.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
