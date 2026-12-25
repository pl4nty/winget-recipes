export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'axon-hub',
		repo: 'axon-releases',
	},
	urls: [
		'https://github.com/axon-hub/axon-releases/releases/download/{github.rawTag}/axon_{version}_windows_amd64.zip',
	],
});
