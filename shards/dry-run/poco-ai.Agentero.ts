export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'poco-ai',
		repo: 'Agentero',
	},
	urls: [
		'https://github.com/poco-ai/Agentero/releases/download/v{version}/Agentero_{version}_x64-setup.exe',
		'https://github.com/poco-ai/Agentero/releases/download/v{version}/Agentero_{version}_x64_en-US.msi',
	],
});
