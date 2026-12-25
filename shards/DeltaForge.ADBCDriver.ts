export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'deltaforge-org',
		repo: 'delta-forge-adbc',
	},
	urls: [
		'https://github.com/deltaforge-org/delta-forge-adbc/releases/download/{github.rawTag}/deltaforge-adbc-{version}-windows-x64.msi',
	],
});
