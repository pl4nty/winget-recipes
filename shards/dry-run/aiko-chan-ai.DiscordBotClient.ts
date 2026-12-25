export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'aiko-chan-ai',
		repo: 'DiscordBotClient',
	},
	urls: [
		'https://github.com/aiko-chan-ai/DiscordBotClient/releases/download/v{version}/DiscordBotClient-win-x64.exe',
	],
});
