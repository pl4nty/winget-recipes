export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'workspacer',
		repo: 'workspacer',
	},
	urls: [
		'https://github.com/workspacer/workspacer/releases/download/{github.rawTag}/workspacer-{version}-stable.msi',
	],
});
