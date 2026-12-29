export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'huvubb',
		repo: 'dmp-analyzer',
	},
	urls: [
		'https://github.com/huvubb/dmp-analyzer/releases/download/v{version}/dmp-analyzer.exe',
	],
});
