export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://fido.ftsafe.com/sk-manager-tool-history-version/',
		regex: /(?<link>https?:[^"'\s<>]*?SK_Win_\d+\.zip)/i,
	},
	urls: ['{captures.link}'],
});
