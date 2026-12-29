export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'vriesdemichael',
		repo: 'mm-mcp',
	},
	urls: [
		'https://github.com/vriesdemichael/mm-mcp/releases/download/v{version}/mm-mcp_{version}_windows_amd64.zip',
		'https://github.com/vriesdemichael/mm-mcp/releases/download/v{version}/mm-mcp_{version}_windows_arm64.zip',
	],
});
