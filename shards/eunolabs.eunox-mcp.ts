export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'eunolabs',
		repo: 'eunox.v2',
	},
	urls: [
		'https://github.com/eunolabs/eunox.v2/releases/download/v{version}/eunox-mcp_{version}_windows_amd64.zip',
		'https://github.com/eunolabs/eunox.v2/releases/download/v{version}/eunox-mcp_{version}_windows_arm64.zip',
	],
});
