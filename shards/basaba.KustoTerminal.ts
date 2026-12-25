export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'basaba',
		repo: 'kusto-terminal',
	},
	urls: [
		'https://github.com/basaba/kusto-terminal/releases/download/{github.rawTag}/KustoTerminal-win-x64-winget.zip',
	],
});
