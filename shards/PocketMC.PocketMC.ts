export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'PocketMC',
		repo: 'pocket-mc-windows',
	},
	urls: [
		'https://github.com/PocketMC/pocket-mc-windows/releases/download/v{version}/PocketMC-win-Setup.exe',
	],
});
