export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'kpoineal',
		repo: 'FlightDeck',
	},
	urls: [
		'https://github.com/kpoineal/FlightDeck/releases/download/{github.rawTag}/FlightDeck.{version}.msi',
	],
});
