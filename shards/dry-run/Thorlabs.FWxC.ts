export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=FW102C',
		regex: /(?<build>[0-9a-f]+)\/fwxc_v(?<version>\d+(?:\.\d+)+)_setup\.zip\?v=(?<part2>\d+)/i,
	},
	urls: [
		'https://media.thorlabs.com/contentassets/{captures.build}/fwxc_v{version}_setup.zip?v={captures.part2}',
	],
});
