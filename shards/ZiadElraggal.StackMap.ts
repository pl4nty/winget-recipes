export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ZiadElraggal',
		repo: 'stackmap',
	},
	urls: [
		'https://github.com/ZiadElraggal/stackmap/releases/download/v{version}/stackmap-{version}-windows-x64.zip',
	],
});
