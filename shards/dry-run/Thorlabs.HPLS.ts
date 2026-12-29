export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=HPLS300',
		regex: /(?<link>https?:[^"'\s<>]*?hpls\d+_setup_v\d+\.setup\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
