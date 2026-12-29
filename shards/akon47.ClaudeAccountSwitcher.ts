export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'akon47',
		repo: 'claude-account-switcher-windows',
	},
	urls: [
		'https://github.com/akon47/claude-account-switcher-windows/releases/download/v{version}/Claude-Account-Switcher-Setup_v{version}-x64.exe',
	],
});
