export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'nomacs',
		repo: 'nomacs',
	},
	urls: ['https://github.com/nomacs/nomacs/releases/download/{version}/nomacs-setup-x64.msi'],
});
