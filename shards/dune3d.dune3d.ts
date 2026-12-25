export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dune3d',
		repo: 'dune3d',
	},
	urls: [
		'https://github.com/dune3d/dune3d/releases/download/{github.rawTag}/dune3d-{version}-x64.msi',
	],
});
