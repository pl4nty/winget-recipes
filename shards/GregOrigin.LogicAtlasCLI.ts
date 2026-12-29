export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gregorik',
		repo: 'LogicAtlas-CLI',
	},
	urls: [
		{
			url: 'https://github.com/gregorik/LogicAtlas-CLI/releases/download/{github.rawTag}/LogicAtlas-CLI_{github.rawTag}.zip',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
