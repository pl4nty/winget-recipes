export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'DanTheMan827',
		repo: 'minecraft-insomnia',
	},
	urls: [
		{
			url: 'https://github.com/DanTheMan827/minecraft-insomnia/releases/download/{github.rawTag}/MinecraftInsomnia.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
});
