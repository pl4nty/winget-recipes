export default defineShard({
	strategy: 'page-match',
	pageMatch: {
		url: 'https://www.thorlabs.com/api/software_pages/check_updates?ItemID=TC300',
		regex: /(?<build>[0-9a-f]+)\/tc(?<part2>\d+)b_v(?<version>\d+(?:\.\d+)+)_setup\.zip/i,
	},
	urls: [
		'https://thin01mstroc282prod.dxcloud.episerver.net/contentassets/{captures.build}/tc300b_v{version}_setup.zip',
	],
});
