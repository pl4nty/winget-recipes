export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'SteamGridDB',
		repo: 'steam-rom-manager',
	},
	urls: [
		'https://github.com/SteamGridDB/steam-rom-manager/releases/download/v{version}/Steam-ROM-Manager-Setup-{version}.exe',
	],
});
