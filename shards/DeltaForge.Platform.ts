export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deltaforge-org',
		repo: 'delta-forge',
	},
	urls: [
		'https://github.com/deltaforge-org/delta-forge/releases/download/{github.rawTag}/deltaforge-{version}-windows-x64.msi',
	],
});
