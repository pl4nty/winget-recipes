export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=MCM301',
		regex:
			/(?<build>[0-9a-f]+)\/mcm(?<part2>\d+)_v(?<version>\d+(?:\.\d+)+)_setup\.zip\?v=(?<part3>\d+)/i,
	},
	urls: [
		'https://media.thorlabs.com/contentassets/{captures.build}/mcm301_v{version}_setup.zip?v={captures.part3}',
	],
});
