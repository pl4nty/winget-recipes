export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'felixgborrego',
		repo: 'simple-docker-ui',
	},
	urls: [
		'https://github.com/felixgborrego/simple-docker-ui/releases/download/{github.rawTag}/SimpleDockerUI-setup.exe',
	],
});
