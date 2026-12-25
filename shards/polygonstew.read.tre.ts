export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'polygonstew',
		repo: 'read.tre',
	},
	urls: ['https://github.com/polygonstew/read.tre/releases/download/v{version}/tre.exe'],
});
