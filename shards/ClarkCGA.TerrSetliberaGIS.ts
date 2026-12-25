export default defineShard({
	strategy: 'github-release',
	version: '{version|.0|.0.}',
	github: {
		owner: 'ClarkCGA',
		repo: 'TerrSet',
	},
	urls: [
		{
			url: 'https://github.com/ClarkCGA/TerrSet/releases/download/{github.rawTag}/setup_TerrSet_liberaGIS_{github.rawTag|.|_}.exe',
			overrides: {
				Architecture: 'x64',
			},
		},
	],
});
