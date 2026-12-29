export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://freecommander.com/de/downloads-2/',
		regex: /FreeCommanderXE-32_setup(\d+)\.zip/i,
	},
	urls: ['https://freecommander.com/downloads/FreeCommanderXE-32_setup{version}.zip'],
});
