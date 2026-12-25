export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'microsoft',
		repo: 'DirectXTK',
	},
	urls: [
		'https://github.com/microsoft/DirectXTK/releases/download/{github.rawTag}/MakeSpriteFont.exe',
	],
	version: {
		source: 'product',
	},
});
