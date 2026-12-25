export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'foldynl',
		repo: 'QLog',
	},
	urls: ['https://github.com/foldynl/QLog/releases/download/v{version}/QLog-{version}-x86_64.exe'],
});
