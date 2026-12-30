export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'APImetrics',
		repo: 'APImetrics-cli',
	},
	urls: [
		'https://github.com/APImetrics/APImetrics-cli/releases/download/{github.rawTag}/apimetrics-{version}-windows-amd64.zip',
	],
});
