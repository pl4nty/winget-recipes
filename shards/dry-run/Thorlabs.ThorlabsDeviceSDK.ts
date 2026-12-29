export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=SC30',
		regex: /(?<link>https?:[^"'\s<>]*?[\d._-]+\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
