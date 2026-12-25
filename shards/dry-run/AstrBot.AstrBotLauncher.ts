export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'AstrBotDevs',
		repo: 'astrbot-launcher',
	},
	urls: [
		'https://github.com/AstrBotDevs/astrbot-launcher/releases/download/v{version}/AstrBot.Launcher_{version}_x64-setup.exe',
		'https://github.com/AstrBotDevs/astrbot-launcher/releases/download/v{version}/AstrBot.Launcher_{version}_arm64-setup.exe',
		'https://github.com/AstrBotDevs/astrbot-launcher/releases/download/v{version}/AstrBot.Launcher_{version}_x64_en-US.msi',
		'https://github.com/AstrBotDevs/astrbot-launcher/releases/download/v{version}/AstrBot.Launcher_{version}_arm64_en-US.msi',
	],
});
