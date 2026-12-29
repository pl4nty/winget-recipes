function discordChatExporter(file: string) {
	return defineShard({
		strategy: 'github-release',
		github: {
			owner: 'Tyrrrz',
			repo: 'DiscordChatExporter',
		},
		urls: [
			`https://github.com/Tyrrrz/DiscordChatExporter/releases/download/{version}/DiscordChatExporter.${file}win-x86.zip`,
			`https://github.com/Tyrrrz/DiscordChatExporter/releases/download/{version}/DiscordChatExporter.${file}win-x64.zip`,
			`https://github.com/Tyrrrz/DiscordChatExporter/releases/download/{version}/DiscordChatExporter.${file}win-arm64.zip`,
		],
	});
}

export default {
	'Tyrrrz.DiscordChatExporter.CLI': discordChatExporter('Cli.'),
	'Tyrrrz.DiscordChatExporter.GUI': discordChatExporter(''),
};
