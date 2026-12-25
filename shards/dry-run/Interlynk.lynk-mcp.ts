export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'interlynk-io',
		repo: 'lynk-mcp',
	},
	urls: [
		'https://github.com/interlynk-io/lynk-mcp/releases/download/v{version}/lynk-mcp_{version}_Windows_arm64.zip',
		'https://github.com/interlynk-io/lynk-mcp/releases/download/v{version}/lynk-mcp_{version}_Windows_x86_64.zip',
	],
});
