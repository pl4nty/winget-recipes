export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'CostaFot',
		repo: 'agents-panel-extension',
	},
	urls: [
		'https://github.com/CostaFot/agents-panel-extension/releases/download/{github.rawTag}/AgentsPanelExtension_{version}_Bundle.Msixbundle',
	],
});
