export default defineShard({
	strategy: 'github-release',
	version: {
		source: 'file',
	},
	github: {
		owner: 'microsoft',
		repo: 'ntttcp',
	},
	urls: [
		'https://github.com/microsoft/ntttcp/releases/download/{github.rawTag}/ntttcp.exe',
		'https://github.com/microsoft/ntttcp/releases/download/{github.rawTag}/ntttcp_arm64.exe',
	],
});
