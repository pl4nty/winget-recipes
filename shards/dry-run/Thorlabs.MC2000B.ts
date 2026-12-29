export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=MC2000B',
		regex: /(?<link>https?:[^"'\s<>]*?mc2000b_v(?<version>\d+(?:\.\d+)+)_setup\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
