export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'lippdev',
		repo: 'consolemode',
	},
	urls: [
		'https://github.com/lippdev/consolemode/releases/download/v{version}/ConsoleMode-Setup-x64.exe',
	],
});
