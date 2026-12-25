export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fabiocolor',
		repo: 'Advanced-Dirt-Removal',
	},
	urls: [
		{
			url: 'https://github.com/fabiocolor/Advanced-Dirt-Removal/releases/download/{github.rawTag}/AdvancedDirtRemoval-Setup-{version}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
