export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'alicecaml',
		repo: 'alice',
		method: 'api-sort',
	},
	urls: [
		'https://github.com/alicecaml/alice/releases/download/{github.rawTag}/alice-{version}-x86_64-windows.zip',
	],
});
