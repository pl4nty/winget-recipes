export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=S7FC',
		regex: /(?<link>https?:[^"'\s<>]*?s7fc_v\d+\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
