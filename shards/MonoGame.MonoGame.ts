export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'product',
	},
	github: {
		owner: 'MonoGame',
		repo: 'MonoGame',
		method: 'api-latest',
		assetRegex: /^MonoGameSetup\.exe$/i,
	},
});
