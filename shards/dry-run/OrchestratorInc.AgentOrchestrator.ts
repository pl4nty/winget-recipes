export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'OrchestratorInc',
		repo: 'agent-orchestrator',
	},
	urls: [
		'https://github.com/OrchestratorInc/agent-orchestrator/releases/download/v{version}/Agent.Orchestrator.Setup.{version}.exe',
	],
});
