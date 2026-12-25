export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'becaring',
		repo: 'cubby',
	},
	urls: [
		'https://github.com/becaring/cubby/releases/download/{github.rawTag}/Cubby-{version}-win-x64.zip',
	],
});
