export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'ThatOneCalculator',
		repo: 'DiscordRPCMaker',
	},
	urls: [
		'https://github.com/ThatOneCalculator/DiscordRPCMaker/releases/download/{github.rawTag}/discordrpcmaker-windows.exe',
	],
});
