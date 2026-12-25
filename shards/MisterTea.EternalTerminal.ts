export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MisterTea',
		repo: 'EternalTerminal',
		tagRegex: /^et-v/,
	},
	urls: [
		'https://github.com/MisterTea/EternalTerminal/releases/download/{github.rawTag}/EternalTerminal-{version}-windows-x64.zip',
	],
});
