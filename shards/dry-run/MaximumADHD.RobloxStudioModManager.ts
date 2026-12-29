export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'MaximumADHD',
		repo: 'Roblox-Studio-Mod-Manager',
		tagRegex: /\.[0-9a-f]{7}$/,
	},
	urls: [
		'https://github.com/MaximumADHD/Roblox-Studio-Mod-Manager/releases/download/{github.rawTag}/RobloxStudioModManager.exe',
	],
});
