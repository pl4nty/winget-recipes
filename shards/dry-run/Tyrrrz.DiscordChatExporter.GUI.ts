export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Tyrrrz',
		repo: 'DiscordChatExporter',
	},
	urls: [
		'https://github.com/Tyrrrz/DiscordChatExporter/releases/download/{version}/DiscordChatExporter.win-x86.zip',
		'https://github.com/Tyrrrz/DiscordChatExporter/releases/download/{version}/DiscordChatExporter.win-x64.zip',
		'https://github.com/Tyrrrz/DiscordChatExporter/releases/download/{version}/DiscordChatExporter.win-arm64.zip',
	],
});
