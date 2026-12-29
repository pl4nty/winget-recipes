export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=MC2000',
		regex: /(?<link>https?:[^"'\s<>]*?mc2000_v\d+\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
