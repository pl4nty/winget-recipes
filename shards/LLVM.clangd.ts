export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clangd',
		repo: 'clangd',
	},
	urls: [
		'https://github.com/clangd/clangd/releases/download/{github.rawTag}/clangd-windows-{version}.zip',
	],
});
