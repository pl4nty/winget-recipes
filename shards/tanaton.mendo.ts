export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tanaton',
		repo: 'mendo',
	},
	urls: ['https://github.com/tanaton/mendo/releases/download/v{version}/mendo.zip'],
});
