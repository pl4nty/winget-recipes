export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'changexbc',
		repo: 'agent-companion',
	},
	urls: [
		'https://github.com/changexbc/agent-companion/releases/download/v{version}/Agent-Companion_windows_x86_64-setup.exe',
	],
});
