export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'pioneerspacesim',
		repo: 'pioneer',
	},
	urls: [
		'https://github.com/pioneerspacesim/pioneer/releases/download/{github.rawTag}/pioneer-{version}-win.exe',
	],
});
