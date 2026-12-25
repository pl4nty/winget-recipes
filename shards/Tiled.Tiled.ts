export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mapeditor',
		repo: 'tiled',
	},
	urls: [
		'https://github.com/mapeditor/tiled/releases/download/v{version}/Tiled-{version}_Windows-7-8_x86.msi',
		'https://github.com/mapeditor/tiled/releases/download/v{version}/Tiled-{version}_Windows-10%2B_x86_64.msi',
	],
});
