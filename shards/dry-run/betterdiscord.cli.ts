export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'BetterDiscord',
		repo: 'cli',
	},
	urls: [
		'https://github.com/BetterDiscord/cli/releases/download/{github.rawTag}/bdcli_{version}_windows_amd64.zip',
		'https://github.com/BetterDiscord/cli/releases/download/{github.rawTag}/bdcli_{version}_windows_arm64.zip',
	],
});
