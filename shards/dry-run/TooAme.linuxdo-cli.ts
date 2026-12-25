export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TooAme',
		repo: 'linuxdo-explorer',
		tagRegex: /^CLI/,
	},
	urls: [
		'https://github.com/TooAme/linuxdo-explorer/releases/download/{github.rawTag}/linuxdo-cli.exe',
	],
});
