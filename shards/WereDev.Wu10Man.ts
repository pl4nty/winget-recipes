export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WereDev',
		repo: 'Wu10Man',
	},
	version: '{version}.0',
	urls: [
		{
			url: 'https://github.com/WereDev/Wu10Man/releases/download/{github.rawTag}/Wu10Man_Installer.msi',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
