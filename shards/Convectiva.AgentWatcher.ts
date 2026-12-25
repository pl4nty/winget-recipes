export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ederpardeiro',
		repo: 'AgentWatcher',
	},
	urls: [
		'https://github.com/ederpardeiro/AgentWatcher/releases/download/{github.rawTag}/AgentWatcher_Setup.exe',
	],
});
