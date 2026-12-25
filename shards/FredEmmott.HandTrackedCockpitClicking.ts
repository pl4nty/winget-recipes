export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'fredemmott',
		repo: 'HTCC',
	},
	urls: [
		'https://github.com/fredemmott/HTCC/releases/download/{github.rawTag}/HTCC-v{version}.msi',
	],
});
