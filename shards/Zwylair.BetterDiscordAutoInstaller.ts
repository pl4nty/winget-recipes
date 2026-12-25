export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'jakubix30',
		repo: 'BetterDiscordAutoInstaller-winget',
	},
	urls: [
		'https://github.com/jakubix30/BetterDiscordAutoInstaller-winget/releases/download/{github.rawTag}/BetterDiscordAutoInstaller.exe',
	],
});
