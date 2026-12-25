export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agent-rt',
		repo: 'arc',
	},
	urls: ['https://github.com/agent-rt/arc/releases/download/v{version}/arc-runner.exe'],
});
