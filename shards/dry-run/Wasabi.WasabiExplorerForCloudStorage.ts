export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://docs.wasabi.com/docs/how-do-i-use-wasabi-explorer-for-windows-with-wasabi.md',
		regex: /(?<link>https?:[^"'\s<>]*?WasabiExplorerSetup_v[\d._-]+_netv[\d._-]+\.exe)/i,
	},
	urls: ['{captures.link}'],
});
