export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ksnip',
		repo: 'ksnip',
	},
	urls: ['https://github.com/ksnip/ksnip/releases/download/{github.rawTag}/ksnip-{version}.msi'],
});
