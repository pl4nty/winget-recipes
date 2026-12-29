export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=TSP',
		regex: /(?<link>https?:[^"'\s<>]*?tsp01_installer_[\d._-]+\.zip[^"'\s<>]*)/i,
	},
	urls: ['{captures.link}'],
});
