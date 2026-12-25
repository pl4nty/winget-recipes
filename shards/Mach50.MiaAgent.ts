export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'mastermach50',
		repo: 'mia-agent',
	},
	urls: [
		'https://github.com/mastermach50/mia-agent/releases/download/{github.rawTag}/mia-agent-windows-x86_64.zip',
	],
});
