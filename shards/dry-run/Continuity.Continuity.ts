export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jatoran',
		repo: 'continuity',
	},
	urls: [
		'https://github.com/jatoran/continuity/releases/download/{github.rawTag}/continuity-{version}-setup.msi',
	],
});
