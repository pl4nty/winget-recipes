export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasp-stats',
		repo: 'jasp-desktop',
	},
	version: '{version}.0',
	urls: [
		'https://github.com/jasp-stats/jasp-desktop/releases/download/{github.rawTag}/JASP-{version}.0-Windows.msix',
	],
});
