export default defineShard({
	strategy: 'static',
	version: {
		source: 'display',
	},
	urls: ['https://www.runescape.com/a=13/downloads/oldschool.msi'],
	state: {
		source: 'response-header',
		url: 'https://www.runescape.com/a=13/downloads/oldschool.msi',
		header: 'last-modified',
	},
});
