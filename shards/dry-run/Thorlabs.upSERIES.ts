export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=upSERIES',
		regex: /(?<link>https?:[^"'\s<>]*?upseries_installer_[\d._-]+\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
