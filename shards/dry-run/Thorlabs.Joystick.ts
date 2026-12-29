export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=MCMK3',
		regex: /(?<link>https?:[^"'\s<>]*?[\d._-]+-joystick-test-utility\.exe[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
