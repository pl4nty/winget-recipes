export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JuanjoFuchs',
		repo: 'agent-mail-cli',
	},
	urls: [
		'https://github.com/JuanjoFuchs/agent-mail-cli/releases/download/v{version}/agent-mail-{version}-windows-x64.exe',
	],
});
