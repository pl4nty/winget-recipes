export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=S5FC',
		regex: /(?<link>https?:[^"'\s<>]*?s5fc_v\d+\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
