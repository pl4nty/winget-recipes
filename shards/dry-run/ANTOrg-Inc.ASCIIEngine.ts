export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'hdfsyu',
		repo: 'ASCIIEngine',
	},
	urls: ['https://github.com/hdfsyu/ASCIIEngine/releases/download/v{version}/ASCIIEngine.msi'],
});
