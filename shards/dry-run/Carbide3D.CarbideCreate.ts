export default defineShard({
	strategy: 'page-match',
	version: {
		source: 'product',
	},
	pageMatch: {
		url: 'https://carbide-downloads.website-us-east-1.linodeobjects.com/builds.json',
		regex: /(?<link>[^"'\s<>]*?CarbideCreate-\d+\.exe)/i,
	},
	urls: ['https://carbide-downloads.website-us-east-1.linodeobjects.com{captures.link}'],
});
