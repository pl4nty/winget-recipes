export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'activescott',
		repo: 'lessmsi',
	},
	urls: [
		'https://github.com/activescott/lessmsi/releases/download/v{version}/lessmsi-v{version}.zip',
	],
});
