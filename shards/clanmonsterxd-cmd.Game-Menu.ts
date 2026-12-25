export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'clanmonsterxd-cmd',
		repo: 'Game-Menu',
	},
	urls: [
		'https://github.com/clanmonsterxd-cmd/Game-Menu/releases/download/{github.rawTag}/setup_game_menu.exe',
	],
});
