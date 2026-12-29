export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www1.sugarsync.com/download/win/',
		regex: /(?<link>https?:[^"'\s<>]*?SugarSyncSetup\.exe)/i,
	},
	urls: ['{captures.link}'],
});
