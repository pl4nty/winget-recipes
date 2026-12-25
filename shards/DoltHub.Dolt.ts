export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'dolthub',
		repo: 'dolt',
	},
	urls: [
		'https://github.com/dolthub/dolt/releases/download/{github.rawTag}/dolt-windows-amd64.msi',
	],
});
