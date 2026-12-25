export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://stardock.cachefly.net/software/DeskScapes/DeskScapes2026/DeskScapes2026_setup.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://stardock.cachefly.net/software/DeskScapes/DeskScapes2026/DeskScapes2026_setup.exe',
		header: 'etag',
	},
	releaseNotes: {
		releaseNotesUrl: 'https://www.stardock.com/products/deskscapes/history',
	},
	replace: true,
});
