export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Y2Z',
		repo: 'monolith',
	},
	urls: ['https://github.com/Y2Z/monolith/releases/download/v{version}/monolith-cli.exe'],
});
