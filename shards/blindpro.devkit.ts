export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blindpro',
		repo: 'dev-kit',
	},
	urls: ['https://github.com/blindpro/dev-kit/releases/download/{github.rawTag}/devkit.zip'],
});
