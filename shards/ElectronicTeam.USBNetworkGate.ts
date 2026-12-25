export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.electronic.us/rss/en-usb-over-ethernet.rss',
		regex: /<item>[\s\S]*?<b>Build: (?<version>\d+(?:\.\d+)+)<\/b>/i,
	},
	urls: [
		{
			url: 'https://cdn.electronic.us/products/usb-over-ethernet/windows/download/usb_network_gate.exe',
			overrides: {
				Architecture: 'neutral',
			},
		},
	],
	releaseNotes: {
		releaseNotesUrl: 'https://www.electronic.us/rss/en-usb-over-ethernet.rss',
	},
	replace: true,
});
