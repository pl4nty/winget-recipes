export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'WSJTX',
		repo: 'wsjtx',
	},
	urls: ['https://github.com/WSJTX/wsjtx/releases/download/v{version}/wsjtx-{version}-win64.exe'],
});
