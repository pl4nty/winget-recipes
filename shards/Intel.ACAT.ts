export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'intel',
		repo: 'acat',
	},
	urls: ['https://github.com/intel/acat/releases/download/{github.rawTag}/ACATSetup-{version}.exe'],
});
