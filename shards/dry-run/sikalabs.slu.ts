export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'sikalabs',
		repo: 'slu',
	},
	urls: ['https://github.com/sikalabs/slu/releases/download/v{version}/slu.exe'],
});
