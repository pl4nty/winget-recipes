export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'saisandeepvaddi',
		repo: 'ten-hands',
	},
	urls: [
		'https://github.com/saisandeepvaddi/ten-hands/releases/download/{github.rawTag}/Ten.Hands.Setup.{version}.exe',
	],
});
