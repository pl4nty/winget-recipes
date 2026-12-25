export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'chrlsio',
		repo: 'agent-skills',
	},
	urls: [
		'https://github.com/chrlsio/agent-skills/releases/download/v{version}/AgentSkills_{version}_x64-setup.exe',
	],
});
