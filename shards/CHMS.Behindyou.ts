export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'iojuedioe9rd',
		repo: 'game-2022.2',
	},
	urls: [
		'https://github.com/iojuedioe9rd/game-2022.2/releases/download/{github.rawTag}/Behind.you.Setup.msi',
	],
});
