export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Serraniel',
		repo: 'DiscordMediaLoader',
	},
	urls: [
		'https://github.com/Serraniel/DiscordMediaLoader/releases/download/{github.rawTag}/Discord_Media_Loader_Setup.exe',
	],
});
