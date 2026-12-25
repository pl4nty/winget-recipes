export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'awaescher',
		repo: 'Fusion',
	},
	urls: [
		{
			url: 'https://github.com/awaescher/Fusion/releases/download/{github.rawTag}/Fusion++.{version}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
