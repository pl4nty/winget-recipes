export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'blackwell-systems',
		repo: 'mcp-assert',
	},
	urls: [
		'https://github.com/blackwell-systems/mcp-assert/releases/download/{github.rawTag}/mcp-assert_{version}_windows_amd64.zip',
		'https://github.com/blackwell-systems/mcp-assert/releases/download/{github.rawTag}/mcp-assert_{version}_windows_arm64.zip',
	],
});
