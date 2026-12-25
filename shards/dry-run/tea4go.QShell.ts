export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'tea4go',
		repo: 'qshell',
	},
	urls: ['https://github.com/tea4go/qshell/releases/download/v{version}/QShell.exe'],
});
