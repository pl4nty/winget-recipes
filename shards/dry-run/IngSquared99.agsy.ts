export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'IngSquared99',
		repo: 'agent-sync',
	},
	urls: [
		'https://github.com/IngSquared99/agent-sync/releases/download/v{version}/agsy_windows_x64.zip',
		'https://github.com/IngSquared99/agent-sync/releases/download/v{version}/agsy_windows_arm64.zip',
	],
});
