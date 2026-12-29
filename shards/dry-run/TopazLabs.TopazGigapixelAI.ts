export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://community.topazlabs.com/c/gigapixel-ai/gigapixel-ai/66',
		regex: /'>Gigapixel\s*v\d+\.\d+\.\d+\s*-\s*v(\d+(?:\.\d+)+)/i,
	},
	urls: [
		'https://downloads.topazlabs.com/deploy/TopazGigapixelAI/{version}/TopazGigapixelAI-{version}.msi',
		'https://downloads.topazlabs.com/deploy/TopazGigapixelAI/{version}/TopazGigapixelAI-arm64-{version}.msi',
	],
});
