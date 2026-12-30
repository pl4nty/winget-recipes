export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'wainmann',
		repo: 'agent-manager',
	},
	urls: [
		'https://github.com/wainmann/agent-manager/releases/download/v{version}/agent-manager_{version}_windows_arm64.zip',
		'https://github.com/wainmann/agent-manager/releases/download/v{version}/agent-manager_{version}_windows_amd64.zip',
	],
});
