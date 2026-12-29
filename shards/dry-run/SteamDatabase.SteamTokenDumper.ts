export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteamDatabase',
		repo: 'SteamTokenDumper',
	},
	urls: [
		'https://github.com/SteamDatabase/SteamTokenDumper/releases/download/{version}/SteamTokenDumper-win-x86.zip',
		'https://github.com/SteamDatabase/SteamTokenDumper/releases/download/{version}/SteamTokenDumper-win-x64.zip',
		'https://github.com/SteamDatabase/SteamTokenDumper/releases/download/{version}/SteamTokenDumper-win-arm64.zip',
	],
});
