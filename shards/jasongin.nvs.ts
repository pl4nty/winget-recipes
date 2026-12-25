export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jasongin',
		repo: 'nvs',
	},
	urls: ['https://github.com/jasongin/nvs/releases/download/{github.rawTag}/nvs-{version}.msi'],
});
