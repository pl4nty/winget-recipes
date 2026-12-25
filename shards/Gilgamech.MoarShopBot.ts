export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'Gilgamech',
		repo: 'MoarShopBot',
	},
	urls: [
		'https://github.com/Gilgamech/MoarShopBot/releases/download/{github.rawTag}/MoarShopBot.exe',
	],
});
