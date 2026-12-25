export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ispysoftware',
		repo: 'agent-install-scripts',
		method: 'api-sort',
		assetRegex: /^(?:AgentDVRSetup_\d+_\d+_\d+_\d+\.exe)$/i,
	},
});
