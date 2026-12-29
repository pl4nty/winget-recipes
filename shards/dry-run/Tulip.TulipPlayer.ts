export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://support.tulip.co/docs/tulip-player-releases',
		regex: /\s*version\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://download.tulip.co/releases/prod/win/Tulip%20Player%20Setup.exe',
		'https://download.tulip.co/releases/prod/win/Tulip%20Player%20Setup.msi',
	],
});
