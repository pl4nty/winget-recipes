export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'JustArchiNET',
		repo: 'ArchiSteamFarm',
	},
	urls: [
		'https://github.com/JustArchiNET/ArchiSteamFarm/releases/download/{version}/ASF-win-x64.zip',
		'https://github.com/JustArchiNET/ArchiSteamFarm/releases/download/{version}/ASF-win-arm64.zip',
	],
});
