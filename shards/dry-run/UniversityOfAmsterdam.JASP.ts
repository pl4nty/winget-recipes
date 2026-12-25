export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasp-stats',
		repo: 'jasp-desktop',
	},
	urls: [
		'https://github.com/jasp-stats/jasp-desktop/releases/download/v{version}/JASP-{version}-Community.msi',
	],
});
