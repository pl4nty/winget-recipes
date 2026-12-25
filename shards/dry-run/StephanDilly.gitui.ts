export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'gitui-org',
		repo: 'gitui',
	},
	urls: ['https://github.com/gitui-org/gitui/releases/download/v{version}/gitui-win.msi'],
});
