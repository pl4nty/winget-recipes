export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'agentteamland',
		repo: 'cli',
	},
	urls: [
		'https://github.com/agentteamland/cli/releases/download/v{version}/atl_{version}_windows_arm64.zip',
		'https://github.com/agentteamland/cli/releases/download/v{version}/atl_{version}_windows_amd64.zip',
	],
});
