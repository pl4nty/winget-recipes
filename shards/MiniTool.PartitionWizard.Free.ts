export default defineShard({
	strategy: 'static',
	version: {
		source: 'product',
	},
	urls: [
		'https://cdn2.minitool.com/download-center/release/products/pw/current-release/pw-free-offline.exe',
	],
	state: {
		source: 'response-header',
		url: 'https://cdn2.minitool.com/download-center/release/products/pw/current-release/pw-free-offline.exe',
		header: 'last-modified',
	},
	replace: true,
	releaseNotes: {
		releaseNotesUrl: 'https://www.partitionwizard.com/upgrade-history.html',
	},
});
