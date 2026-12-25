export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://manticore.nz/weatherbot',
		regex: /set-01__version">\s*(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://files.mac-attic.com/downloads/manticoresw/weatherbot/Weatherbot-windows-{version}.zip',
	],
});
