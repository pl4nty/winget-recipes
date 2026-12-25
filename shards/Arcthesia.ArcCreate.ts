export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Arcthesia',
		repo: 'ArcCreate',
	},
	urls: [
		{
			url: 'https://github.com/Arcthesia/ArcCreate/releases/download/{github.rawTag}/StandaloneWindows64.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
