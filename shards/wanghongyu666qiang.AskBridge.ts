export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wanghongyu666qiang',
		repo: 'AskBridge',
	},
	urls: [
		'https://github.com/wanghongyu666qiang/AskBridge/releases/download/v{version}/AskBridge-{version}-windows-x64.zip',
	],
});
