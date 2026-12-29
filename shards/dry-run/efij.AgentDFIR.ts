export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'efij',
		repo: 'AgentDFIR',
	},
	urls: [
		'https://github.com/efij/AgentDFIR/releases/download/v{version}/agentdfir-v{version}-windows-amd64.exe',
		'https://github.com/efij/AgentDFIR/releases/download/v{version}/agentdfir-v{version}-windows-arm64.exe',
	],
});
