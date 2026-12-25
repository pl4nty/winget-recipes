export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Matt-17',
		repo: 'QTop',
	},
	urls: [
		'https://github.com/Matt-17/QTop/releases/download/{github.rawTag}/QTop-{version}-x64.msi',
	],
});
