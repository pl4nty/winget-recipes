export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'oleg-shilo',
		repo: 'mkshim',
	},
	urls: ['https://github.com/oleg-shilo/mkshim/releases/download/v{version}/mkshim.zip'],
});
