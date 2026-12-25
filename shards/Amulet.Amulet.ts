export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ianmaclarty',
		repo: 'amulet',
	},
	urls: [
		'https://github.com/ianmaclarty/amulet/releases/download/{github.rawTag}/amulet-v{version}-windows.zip',
	],
});
