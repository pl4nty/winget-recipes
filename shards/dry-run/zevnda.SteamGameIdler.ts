export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'zevnda',
		repo: 'steam-game-idler',
	},
	urls: [
		'https://github.com/zevnda/steam-game-idler/releases/download/{version}/Steam.Game.Idler_{version}_Windows_x64-setup.exe',
	],
});
