export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=KURIOS',
		regex: /(?<build>[0-9a-f]+)\/kurios_v(?<version>\d+(?:\.\d+)+)_setup\.zip\?v=(?<part2>\d+)/i,
	},
	urls: [
		'https://media.thorlabs.com/contentassets/{captures.build}/kurios_v{version}_setup.zip?v={captures.part2}',
	],
});
