export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'teradata-labs',
		repo: 'loom',
	},
	urls: ['https://github.com/teradata-labs/loom/releases/download/v{version}/loom-windows-x64.zip'],
});
