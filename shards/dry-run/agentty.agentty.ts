export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agentty-org',
		repo: 'agentty',
	},
	urls: [
		'https://github.com/agentty-org/agentty/releases/download/v{version}/agentty-windows-x86_64.msi',
	],
});
