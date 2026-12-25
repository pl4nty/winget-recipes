export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'umlfri',
		repo: 'umlfri2',
	},
	urls: [
		'https://github.com/umlfri/umlfri2/releases/download/{github.rawTag}/umlfri-setup-{version}.exe',
	],
});
