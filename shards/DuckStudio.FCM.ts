export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DuckDuckStudio',
		repo: 'fcm',
	},
	urls: [
		{
			url: 'https://github.com/DuckDuckStudio/fcm/releases/download/{github.rawTag}/FunContentManager_Setup.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
