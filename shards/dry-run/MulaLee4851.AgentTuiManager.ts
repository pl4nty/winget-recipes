export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MulaLee4851',
		repo: 'AgentTuiManager',
	},
	urls: [
		'https://github.com/MulaLee4851/AgentTuiManager/releases/download/v{version}/Agent-TUI-Manager-Setup-{version}-x64.exe',
	],
});
