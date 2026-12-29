export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ratomirjovanovic',
		repo: 'pandaward',
	},
	urls: [
		'https://github.com/ratomirjovanovic/pandaward/releases/download/v{version}/pandaward-windows-amd64.exe',
	],
});
