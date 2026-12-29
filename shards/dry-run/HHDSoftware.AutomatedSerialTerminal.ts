export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://hhdsoftware.com/serial-port-terminal/history',
		regex: />\s*<span>(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://hhdsoftware.com/download/automated-serial-terminal.exe',
		'https://hhdsoftware.com/download/automated-serial-terminal-arm64.exe',
	],
});
