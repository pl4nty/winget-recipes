export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'cosmicvi',
		repo: 'papers-for-windows',
	},
	urls: [
		'https://github.com/cosmicvi/papers-for-windows/releases/download/{github.rawTag}/papers-{version}-installer-x64.exe',
	],
});
