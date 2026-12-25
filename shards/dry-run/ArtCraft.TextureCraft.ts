export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'storytold',
		repo: 'texturecraft',
	},
	urls: [
		'https://github.com/storytold/texturecraft/releases/download/v{version}/texturecraft-{version}-windows-x64.msi',
		'https://github.com/storytold/texturecraft/releases/download/v{version}/texturecraft-{version}-windows-arm64.msi',
	],
});
