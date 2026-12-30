export default defineShard({
	strategy: 'github-release',
	github: {
		owner: 'TanbinHossainHimel',
		repo: 'charge-deck',
	},
	urls: [
		'https://github.com/TanbinHossainHimel/charge-deck/releases/download/v{version}/ChargeDeck-Setup-{version}.exe',
	],
});
