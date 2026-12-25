export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agentclash',
		repo: 'agentclash',
	},
	urls: [
		'https://github.com/agentclash/agentclash/releases/download/v{version}/agentclash_windows_arm64.zip',
		'https://github.com/agentclash/agentclash/releases/download/v{version}/agentclash_windows_amd64.zip',
	],
});
